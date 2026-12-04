import express from 'express'
import { authMiddleware } from '../middleware/authMiddleware.js'
import { createOrderController, getOrderByIdController, getUserOrdersController } from '../controllers/ordersController.js'
const router = express.Router()
router.use(authMiddleware)

router.post('/', createOrderController)
router.get('/', getUserOrdersController)
router.get('/:id', getOrderByIdController)
export default router