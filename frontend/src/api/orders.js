import { apiUrl } from "./api"

export const createOrder = async (shippingData, paymentMethod) => {
    const response = await apiUrl.post('/orders', {
        shippingData,
        paymentMethod
    })
    return response.data
}
export const getOrderById = async (orderId) => {
    const response = await apiUrl.get(`/orders/${orderId}`)
    return response.data
}