import express, { Router } from 'express'
import * as controller from '../controllers/authController.js'
import {protect} from '../middlewares/authMiddleware.js'

const router = express.Router();

router.post('/register', controller.register)

router.post('/login', controller.login)

router.get('/profile', protect, controller.profile)

export {router}