import express from 'express'
import { authMiddleware } from '../middleware/authMiddleware.js'
import { createOrderController, getOrderByIdController } from '../controllers/ordersController.js'
const router = express.Router()
router.use(authMiddleware)

router.post('/', createOrderController)
router.get('/:id', getOrderByIdController)
export default router