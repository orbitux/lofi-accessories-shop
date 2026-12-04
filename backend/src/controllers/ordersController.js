import { createOrderService } from "../services/orders/createOrderService.js"
import { getOrderByIdService } from "../services/orders/getOrderByIdService.js"
import { getUserOrdersService } from "../services/orders/getUserOrdersService.js"

export const createOrderController = async (req, res) => {
    try {
        const { shippingData, paymentMethod } = req.body
        const order = await createOrderService(req.user.id, shippingData, paymentMethod)
        res.status(201).json({
            message: "Order created successfully",
            order
        })
    } catch (error) {
        console.error(error)

        res.status(error.statusCode || 500).json({
            message: error.message || "Failed to create order"
        })
    }
}

export const getOrderByIdController = async (req, res) => {
    try {
        const { id } = req.params
        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                message: "Invalid order ID"
            })

        }
        const order = await getOrderByIdService(Number(id), req.user.id)
        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            })
        }
        res.status(200).json(order)
    } catch (error) {
        console.error(error)

        res.status(500).json({
            message: "Failed to fetch order"
        })
    }
}
export const getUserOrdersController = async (req, res) => {
    try {
        const orders = await getUserOrdersService(req.user.id)
        res.status(200).json({
            orders
        })
    } catch (error) {
        console.error(error)

        res.status(500).json({
            message: "Failed to fetch user orders"
        })
    }
}