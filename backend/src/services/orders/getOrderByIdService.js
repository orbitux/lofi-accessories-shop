import { pool } from '../../../config/database.js'
export const getOrderByIdService = async (orderId, userId) => {
    const orderResult = await pool.query(
        `
            SELECT 
                o.id,
                o.status,
                o.subtotal_amount,
                o.shipping_amount,
                o.total_amount,
                o.created_at,
                o.recipient_name,
                o.phone,
                o.province,
                o.city,
                o.address,
                o.plaque,
                o.unit,
                o.postal_code,
                p.status AS payment_status,
                p.payment_method
            FROM orders o
            LEFT JOIN payments p
                ON p.order_id = o.id
            WHERE o.id = $1
                AND o.user_id = $2
        `, [orderId, userId]
    )
    if (orderResult.rowCount === 0) {
        return null
    }
    const order = orderResult.rows[0]

    const itemsResult = await pool.query(
        `
            SELECT
                id,
                product_name,
                variant_color,
                image_url,
                unit_price,
                quantity,
                subtotal
            FROM order_items
            WHERE order_id = $1
            ORDER BY id
        `, [orderId]
    )
    return {
        ...order,
        subtotal_amount: Number(order.subtotal_amount),
        shipping_amount: Number(order.shipping_amount),
        total_amount: Number(order.total_amount),
        items: itemsResult.rows.map(item => ({
            ...item,
            unit_price: Number(item.unit_price),
            quantity: Number(item.quantity),
            subtotal: Number(item.subtotal)
        }))
    }
}