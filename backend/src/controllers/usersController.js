import { changeMyPasswordService, updateMyProfileService } from "../services/usersService.js"

export const updateMyProfileController = async (req, res) => {
    try {
        const userId = req.user.id
        const { name, email, phone } = req.body
        if (
            typeof name !== 'string' ||
            typeof email !== 'string' ||
            typeof phone !== 'string'
        ) {
            return res.status(400).json({
                message: 'All profile fields are required.'
            })
        }
        const normalizedName = name.trim()
        const normalizedEmail = email.trim().toLowerCase()
        const normalizedPhone = phone.trim()

        if (normalizedEmail.length < 2) {
            return res.status(400).json({
                message: "Name must contain at least 2 characters"
            })
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

        if (!emailRegex.test(normalizedEmail)) {
            return res.status(400).json({
                message: 'Invalid email address.'
            })
        }
        if (!/^09\d{9}$/.test(normalizedPhone)) {
            return res.status(400).json({
                message: "Invalid phone number"
            })
        }
        const user = await updateMyProfileService({ userId, name: normalizedName, email: normalizedEmail, phone: normalizedPhone })
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }
        return res.status(200).json({
            message: "Profile updated Successfully",
            user
        })

    } catch (error) {
        console.error('Update profile error:', error)

        if (error.code === '23505') {
            return res.status(409).json({
                message: 'This email is already registered.'
            })
        }

        return res.status(500).json({
            message: 'Failed to update profile.'
        })
    }
}
export const changeMyPasswordController = async (req, res) => {
    try {
        const userId = req.user.id
        const { currentPassword, newPassword } = req.body
        if (
            typeof currentPassword !== 'string' ||
            typeof newPassword !== 'string'
        ) {
            return res.status(400).json({
                message: 'Current and new passwords are required.'
            })
        }

        if (newPassword.length < 8) {
            return res.status(400).json({
                message: 'New password must contain at least 8 characters.'
            })
        }

        const result = await changeMyPasswordService({ userId, currentPassword, newPassword })

        if (result === 'USER_NOT_FOUND') {
            return res.status(404).json({
                message: 'User not found.'
            })
        }
        if (result === 'INVALID_PASSWORD') {
            return res.status(400).json({
                message: 'Current password is incorrect.'
            })
        }
        if (result === 'SAME_PASSWORD') {
            return res.status(400).json({
                message: 'New password must be different from current password.'
            })
        }
        return res.status(200).json({
            message: 'Password changed successfully.'
        })
    } catch (error) {
        console.error('Change password error:', error)

        return res.status(500).json({
            message: 'Failed to change password.'
        })
    }
}