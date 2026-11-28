import pool from '../db-connect.js'

const SORTABLE_COLUMNS = ['id', 'guest_name', 'created_date']
const DEFAULT_SORT_COLUMN = 'created_date'

const Receipt = {
    // Get all receipts
    async getAll ({ sort, order, page = 1, limit = 10, guestName, createdDate }) {
        const offset = (page - 1) * limit
        const { whereClause, params } = buildFilterClause(guestName, createdDate)

        // ORDER BY can't use bind parameters, so the column is checked against a whitelist.
        // The id tiebreaker keeps rows from repeating or going missing across pages.
        const sortColumn = SORTABLE_COLUMNS.includes(sort) ? sort : DEFAULT_SORT_COLUMN
        const sortDirection = order === 'asc' ? 'ASC' : 'DESC'

        const query = `
            SELECT * FROM receipts
            ${whereClause}
            ORDER BY ${sortColumn} ${sortDirection}, id ${sortDirection}
            LIMIT $${params.length + 1} OFFSET $${params.length + 2}
        `
        const result = await pool.query(query, [...params, limit, offset])
        return result.rows
    },

    // Get total count of receipts
    async getCount ({ guestName, createdDate }) {
        const { whereClause, params } = buildFilterClause(guestName, createdDate)

        const query = `SELECT COUNT(*) FROM receipts ${whereClause}`
        const result = await pool.query(query, params)
        return parseInt(result.rows[0].count)
    },

    // Insert receipt
    async addReceipt (receipt) {
        const { createdDate, guestName, receiptData } = receipt

        const client = await pool.connect()

        try {
            await client.query('BEGIN')
            
            const receiptQuery = `
                INSERT INTO receipts (created_date, guest_name)
                VALUES ($1, $2)
                RETURNING id
            `
            const receiptResult = await client.query(receiptQuery, [createdDate, guestName])
            const receiptId = receiptResult.rows[0].id
            
            await handleReceiptItems(client, receiptId, receiptData)
            await client.query('COMMIT')

            return { id: receiptId }
        } catch (error) {
            await client.query('ROLLBACK')
            throw error
        } finally {
            client.release()
        }
    }
}

function buildFilterClause (guestName, createdDate) {
    const conditions = []
    const params = []

    if (guestName) {
        params.push(`%${guestName}%`)
        conditions.push(`guest_name ILIKE $${params.length}`)
    }

    if (createdDate) {
        params.push(`%${createdDate}%`)
        conditions.push(`created_date::text ILIKE $${params.length}`)
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : ''
    return { whereClause, params }
}

async function handleReceiptItems (client, receiptId, receiptData) {
    for (const item of receiptData) {
        const itemQuery = `
            INSERT INTO receipt_items (
                receipt_id, room_number, room_type, check_in, 
                check_out, price_per_night, stay_duration, extra_beds
            ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        `
        await client.query(itemQuery, [
            receiptId,
            item.roomNumber,
            item.roomType,
            item.checkIn,
            item.checkOut,
            item.pricePerNight,
            item.stayDuration,
            item.extraBeds
        ])
    }
}

export default Receipt
