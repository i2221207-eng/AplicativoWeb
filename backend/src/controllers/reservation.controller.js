import {
  Reservation,
  Local,
  Decoration,
  User,
  Payment
} from '../models/index.js'

/* =====================================
   CREAR RESERVA
===================================== */

export const createReservation = async (req, res) => {
  try {
    const {
      user_id,
      local_id,
      event_date,
      guests,
      decorations
    } = req.body

    // 🔥 Verificar disponibilidad
    const existingReservation = await Reservation.findOne({
      where: { local_id, event_date }
    })

    if (existingReservation) {
      return res.status(400).json({
        message: 'El local ya está reservado para esa fecha'
      })
    }

    const local = await Local.findByPk(local_id)
    if (!local) {
      return res.status(404).json({ message: 'Local no encontrado' })
    }

    let totalPrice = Number(local.price_per_day)

    // 🔥 Sumar decoraciones
    if (decorations && decorations.length > 0) {
      const decorationItems = await Decoration.findAll({
        where: { id: decorations }
      })

      decorationItems.forEach(d => {
        totalPrice += Number(d.price)
      })
    }

    const reservation = await Reservation.create({
      user_id,
      local_id,
      event_date,
      guests,
      total_price: totalPrice,
      status: 'pending'
    })

    if (decorations && decorations.length > 0) {
      await reservation.addDecorations(decorations)
    }

    res.status(201).json(reservation)

  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Error al crear reserva' })
  }
}

/* =====================================
   OBTENER TODAS
===================================== */

export const getReservations = async (req, res) => {
  try {
    const reservations = await Reservation.findAll({
      include: [
        { model: User },
        { model: Local },
        { model: Decoration },
        { model: Payment }
      ],
      order: [['createdAt', 'DESC']]
    })

    res.json(reservations)
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener reservas' })
  }
}

/* =====================================
   OBTENER UNA
===================================== */

export const getReservationById = async (req, res) => {
  try {
    const reservation = await Reservation.findByPk(req.params.id, {
      include: [
        { model: User },
        { model: Local },
        { model: Decoration },
        { model: Payment }
      ]
    })

    if (!reservation) {
      return res.status(404).json({ message: 'Reserva no encontrada' })
    }

    res.json(reservation)
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener reserva' })
  }
}

/* =====================================
   CANCELAR RESERVA
===================================== */

export const cancelReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findByPk(req.params.id)

    if (!reservation) {
      return res.status(404).json({ message: 'Reserva no encontrada' })
    }

    reservation.status = 'cancelled'
    await reservation.save()

    res.json({ message: 'Reserva cancelada correctamente' })
  } catch (error) {
    res.status(500).json({ message: 'Error al cancelar reserva' })
  }
}

/* =====================================
   ELIMINAR (ADMIN)
===================================== */

export const deleteReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findByPk(req.params.id)

    if (!reservation) {
      return res.status(404).json({ message: 'Reserva no encontrada' })
    }

    await reservation.destroy()

    res.json({ message: 'Reserva eliminada' })
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar reserva' })
  }
}
/* =====================================
   Actualizar Estado
===================================== */
export const updateReservationStatus = async (req, res) => {
  try {
    const reservation = await Reservation.findByPk(req.params.id)

    if (!reservation) {
      return res.status(404).json({ message: 'Reserva no encontrada' })
    }

    reservation.status = req.body.status
    await reservation.save()

    const updatedReservation = await Reservation.findByPk(
      reservation.id,
      {
        include: [
          { model: User },
          { model: Local },
          {
            model: Decoration,
            include: [{ model: DecorationImage, as: 'images' }]
          },
          { model: Payment }
        ]
      }
    )

    res.json(updatedReservation)

  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar estado' })
  }
}
