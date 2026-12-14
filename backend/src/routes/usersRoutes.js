import express from 'express'

import { authMiddleware } from '../middleware/authMiddleware.js'
import { changeMyPasswordController, updateMyProfileController } from '../controllers/usersController.js'

const router = express.Router()

router.patch('/profile', authMiddleware, updateMyProfileController)
router.patch('/password', authMiddleware, changeMyPasswordController)

export default router