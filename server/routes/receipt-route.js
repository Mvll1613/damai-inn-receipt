import { Router } from 'express'

import receiptController from '../controllers/receipt-controller.js'
import { validateReceipt, validateReceiptId } from '../middlewares/validation.js'

const router = Router()

router.get('/list', receiptController.getAll)
router.get('/detail/:id', validateReceiptId, receiptController.getDetail)

router.post('/add', validateReceipt, receiptController.addReceipt)
router.post('/correct/:id', validateReceiptId, validateReceipt, receiptController.correctReceipt)

router.put('/void/:id', validateReceiptId, receiptController.voidReceipt)

export default router
