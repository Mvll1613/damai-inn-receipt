import Receipt from '../models/receipt-model.js'

const receiptController = {
    // GET all receipts
    async getAll (req, res, next) {
        const { sort, order, page, limit, guestName, createdDate } = req.query

        const pageNum = parseInt(page) || 1
        const limitNum = parseInt(limit) || 10

        try {
            const receipts = await Receipt.getAll({
                sort,
                order,
                page: pageNum,
                limit: limitNum,
                guestName,
                createdDate
            })
            const totalRecords = await Receipt.getCount({ guestName, createdDate })
            const pagination = {
                page: pageNum,
                limit: limitNum,
                totalRecords: totalRecords
            }

            res.status(200).json({
                code: 200,
                success: true,
                message: 'OK',
                data: receipts,
                pagination
            })
        } catch (error) {
            next(error)
        }
    },

    async getDetail (req, res, next) {
        try {
            const receipt = await Receipt.getById(req.params.id)

            if (!receipt) {
                return next(createError(404, 'Kwitansi tidak ditemukan.'))
            }

            res.status(200).json({
                code: 200,
                success: true,
                message: 'OK',
                data: receipt
            })
        } catch (error) {
            next(error)
        }
    },

    async addReceipt (req, res, next) {
        const { createdDate, guestName, receiptData } = req.body

        try {
            const receipt = await Receipt.addReceipt({
                createdDate,
                guestName,
                receiptData
            })
            res.status(200).json({
                code: 200,
                success: true,
                message: 'OK'
            })
        } catch (error) {
            next(error)
        }
    },

    async correctReceipt (req, res, next) {
        const { createdDate, guestName, receiptData } = req.body

        try {
            const receipt = await Receipt.correctReceipt(req.params.id, {
                createdDate,
                guestName,
                receiptData
            })

            if (!receipt) {
                return next(createError(404, 'Kwitansi tidak ditemukan atau sudah dibatalkan.'))
            }

            res.status(200).json({
                code: 200,
                success: true,
                message: 'OK',
                data: receipt
            })
        } catch (error) {
            next(error)
        }
    },

    async voidReceipt (req, res, next) {
        try {
            const isVoided = await Receipt.voidReceipt(req.params.id)

            if (!isVoided) {
                return next(createError(404, 'Kwitansi tidak ditemukan atau sudah dibatalkan.'))
            }

            res.status(200).json({
                code: 200,
                success: true,
                message: 'OK'
            })
        } catch (error) {
            next(error)
        }
    }
}

const createError = (statusCode, message) => {
    const error = new Error(message)
    error.statusCode = statusCode
    error.errorMessage = [message]
    return error
}

export default receiptController
