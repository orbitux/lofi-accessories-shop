import { pool } from "../../../config/database.js"
const SHIPPING_FEE = 150000
const PAYMENT_METHODS = [
    "online",
    "card_transfer",
    "cash_on_delivery"
]

export const createOrderService = async (userId, shippingData, paymentMethod) => {
    if (!PAYMENT_METHODS.includes(paymentMethod)) {
        const error = new Error("روش پرداخت معتبر نیست")
        error.statusCode = 400
        throw error
    }
    const requiredFields = [
        "recipient_name",
        "phone",
        "province",
        "city",
        "address",
        "postal_code"
    ]
    for (const field of requiredFields) {
        if (!shippingData?.[field]?.trim()) {
            const error = new Error("اطلاعات آدرس کامل نیست")
            error.statusCode = 400
            throw error
        }
    }
    const client = await pool.connect()
    try {
        await client.query("BEGIN")

        // Lock the user's cart to prevent concurrent order creation
        const cartResult = await client.query(
            `
                SELECT id FROM carts WHERE user_id = $1 FOR UPDATE
            `, [userId]
        )
        if (cartResult.rowCount === 0) {
            const error = new Error("سبد خرید پیدا نشد")
            error.statusCode = 400
            throw error
        }
        const cartId = cartResult.rows[0].id

        // Read current prices and stock from the database
        const cartItemsResult = await client.query(
            `
                SELECT
                    ci.id AS cart_item_id,
                    ci.product_variant_id,
                    ci.quantity,
                    p.name AS product_name,
                    pv.color AS variant_color,
                    pv.price AS unit_price,
                    pi.url AS image_url,
                    pv.stock
                    FROM cart_items ci
                    JOIN product_variants pv
                        ON pv.id = ci.product_variant_id
                    JOIN products p
                        ON p.id = pv.product_id
                    LEFT JOIN LATERAL (
                        SELECT image_url AS url
                        FROM product_images
                        WHERE product_id = p.id
                        ORDER BY sort_order ASC
                        LIMIT 1
                    ) pi ON true
                    WHERE ci.cart_id = $1
                    FOR UPDATE OF ci, pv;
            `, [cartId]
        )
        const cartItems = cartItemsResult.rows

        if (cartItems.length === 0) {
            const error = new Error("سبد خرید خالی است")
            error.statusCode = 400
            throw error
        }

        // Validate quantities and stock
        for (const item of cartItems) {
            if (item.quantity <= 0) {
                const error = new Error('تعداد محصول معتبر نیست')
                error.statusCode = 400
                throw error
            }
            if (item.stock < item.quantity) {
                const error = new Error(
                    `موجودی محصول «${item.product_name}» کافی نیست`
                )
                error.statusCode = 409
                throw error
            }
        }

        // Calculate subtotal using current database prices
        const subtotalAmount = cartItems.reduce(
            (total, item) => total + Number(item.unit_price) * Number(item.quantity), 0
        )
        const totalAmount = subtotalAmount + SHIPPING_FEE

        // Create order with address snapshot
        const orderResult = await client.query(
            `
                INSERT INTO orders (user_id,
                    status,
                    subtotal_amount,
                    shipping_amount,
                    total_amount,
                    recipient_name,
                    phone,
                    province,
                    city,
                    address,
                    plaque,
                    unit,
                    postal_code
                )
                VALUES($1,'pending',$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
                    RETURNING id, total_amount, status
            `, [userId, subtotalAmount, SHIPPING_FEE, totalAmount, shippingData.recipient_name.trim(),
            shippingData.phone.trim(),
            shippingData.province.trim(),
            shippingData.city.trim(),
            shippingData.address.trim(),
            shippingData.plaque?.trim() || null,
            shippingData.unit?.trim() || null,
            shippingData.postal_code.trim()]
        )

        const order = orderResult.rows[0]

        // Create order item snapshots and decrease stock
        for (const item of cartItems) {
            const unitPrice = Number(item.unit_price)
            const quantity = Number(item.quantity)
            const itemSubtotal = unitPrice * quantity

            await client.query(
                `
                    INSERT INTO order_items (
                        order_id,
                        product_variant_id,
                        product_name,
                        variant_color,
                        image_url,
                        unit_price,
                        quantity,
                        subtotal
                    )
                    VALUES($1, $2, $3, $4, $5, $6, $7, $8)
                `, [
                order.id,
                item.product_variant_id,
                item.product_name,
                item.variant_color,
                item.image_url,
                unitPrice,
                quantity,
                itemSubtotal
            ]
            )
            const stockResult = await client.query(
                `
                    UPDATE product_variants SET stock = stock - $1
                    WHERE id = $2
                        AND stock >= $1
                `, [quantity, item.product_variant_id]
            )
            if (stockResult.rowCount !== 1) {
                const error = new Error(`موجودی محصول ${item.product_name} کافی نیست`)
                error.statusCode = 409
                throw error
            }
        }

        // Create pending payment record
        await client.query(
            `
                INSERT INTO payments (order_id,amount,status,payment_method)
                VALUES ($1,$2,'pending',$3)
            `, [order.id, totalAmount, paymentMethod]
        )

        // Clear the user's cart after successful order creation
        await client.query(
            `
                DELETE FROM cart_items WHERE cart_id = $1
            `, [cartId]
        )
        await client.query("COMMIT")
        return {
            orderId: order.id,
            totalAmount: Number(order.total_amount),
            status: order.status
        }
    } catch (error) {
        await client.query("ROLLBACK")
        throw error
    } finally {
        client.release()
    }
}