import { pool } from '../../config/database.js'
import bcrypt from 'bcryptjs'
export const updateMyProfileService = async ({ userId, name, email, phone }) => {
    const result = await pool.query(
        `   
            UPDATE users SET name = $1, email = $2, phone = $3, updated_at = CURRENT_TIMESTAMP
            WHERE id = $4 RETURNING id,name,email,phone,role,created_at,updated_at
            `, [name, email, phone, userId]
    )
    return result.rows[0] ?? null
}

export const changeMyPasswordService = async ({ userId, currentPassword, newPassword }) => {
    const userResult = await pool.query(`
            SELECT password FROM users WHERE id = $1
        `, [userId])

    if (userResult.rows.length === 0) {
        return 'USER_NOT_FOUND'
    }

    const isPasswordValid = await bcrypt.compare(
        currentPassword,
        userResult.rows[0].password
    )
    if (!isPasswordValid) {
        return 'INVALID_PASSWORD'
    }
    if (currentPassword === newPassword) {
        return 'SAME_PASSWORD'
    }
    const hashedPassword = await bcrypt.hash(newPassword, 12)

    await pool.query(
        `UPDATE users SET password = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2`, [hashedPassword, userId]
    )

    return "SUCCESS"
}