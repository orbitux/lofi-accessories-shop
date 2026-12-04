import { pool } from "../../../config/database.js"

export const getUserOrdersService = async (userId) => {
    const orderResult = await pool.query(
        `
            SELECT 
                o.id,
                o.status,
                o.subtotal_amount,
                o.shipping_amount,
                o.total_amount,
                o.created_at,
                p.status AS payment_status,
                p.payment_method
            FROM orders o
            LEFT JOIN payments p
                ON p.order_id = o.id
            WHERE o.user_id = $1
            ORDER BY o.created_at DESC
        `, [userId]
    )
    const orders = orderResult.rows
    if (orders.length === 0) {
        return []
    }
    const orderIds = orders.map(order => order.id)
    const itemsResult = await pool.query(
        `
            SELECT
                order_id,
                id,
                product_name,
                variant_color,
                image_url,
                unit_price,
                quantity,
                subtotal
            FROM order_items
            WHERE order_id = ANY($1::int[])
            ORDER BY id
        `, [orderIds]
    )
    const itemsByOrder = {}
    for (const item of itemsResult.rows) {
        if (!itemsByOrder[item.order_id]) {
            itemsByOrder[item.order_id] = []
        }
        itemsByOrder[item.order_id].push({
            ...item,
            unit_price: Number(item.unit_price),
            quantity: Number(item.quantity),
            subtotal: Number(item.subtotal)
        })
    }
    return orders.map(order => ({
        ...order,
        subtotal_amount: Number(order.subtotal_amount),
        shipping_amount: Number(order.shipping_amount),
        total_amount: Number(order.total_amount),
        items: itemsByOrder[order.id] || []
    }))
}