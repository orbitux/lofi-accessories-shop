import { pool } from "../../config/database.js"

// Get all addresses belonging to the authenticated user
export const getAllAddressesService = async (userId) => {
    const result = await pool.query(
        "SELECT * FROM addresses WHERE user_id = $1 ORDER BY created_at DESC", [userId]
    )
    return result.rows
}
// Get a specific address belonging to the authenticated user
export const getAddressesService = async (id, userId) => {
    const result = await pool.query(
        "SELECT * FROM addresses WHERE id = $1 AND user_id = $2", [id, userId]
    )
    return result.rows[0]
}
// Create a new address
export const postAddressService = async (userId, title, recipient_name, phone, province, city, address, postal_code, plaque, unit) => {
    const result = await pool.query(
        "INSERT INTO addresses (user_id, title, recipient_name, phone, province, city, address, postal_code,plaque,unit) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING * "
        , [userId, title, recipient_name, phone, province, city, address, postal_code, plaque, unit]
    )
    return result.rows[0]
}

// Update an existing address
export const updateAddressService = async (id, userId, title, recipient_name, phone, province, city, address, postal_code, plaque, unit) => {
    const result = await pool.query(
        `UPDATE addresses SET 
            title = $1,
            recipient_name = $2,
            phone = $3,
            province = $4, 
            city = $5,
            address = $6,
            postal_code = $7,
            plaque = $8,
            unit = $9,
            updated_at = CURRENT_TIMESTAMP
            WHERE id = $10 AND user_id = $11 RETURNING *
            `,
        [title, recipient_name, phone, province, city, address, postal_code, plaque, unit, id, userId]
    )
    return result.rows[0]
}
// Delete an existing address
export const deleteAddressService = async (id, userId) => {
    const result = await pool.query(
        "DELETE FROM addresses WHERE id = $1 AND user_id = $2 RETURNING *", [id, userId]
    )
    return result.rows[0]
}