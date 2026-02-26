import { Router } from 'express'
import {
  createReservation,
  getReservations,
  getReservationById,
  cancelReservation,
  deleteReservation,
  updateReservationStatus 
} from '../controllers/reservation.controller.js'

import { authMiddleware } from '../middlewares/auth.middleware.js'

const router = Router()

router.post('/', authMiddleware, createReservation)
router.get('/', authMiddleware, getReservations)
router.get('/:id', authMiddleware, getReservationById)
router.put('/:id/cancel', authMiddleware, cancelReservation)
router.delete('/:id', authMiddleware, deleteReservation)
router.put('/:id/status', authMiddleware, updateReservationStatus)

export default router
