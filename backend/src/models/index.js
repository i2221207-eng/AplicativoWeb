import sequelize from '../config/database.js'

import User from './User.js'
import Local from './Local.js'
import Decoration from './Decoration.js'
import Reservation from './Reservation.js'
import ReservationDecoration from './ReservationDecoration.js'
import Payment from './Payment.js'
import DecorationImage from './DecorationImage.js'

/* =========================
   RELACIONES
========================= */

// ================= USER - RESERVATION =================
User.hasMany(Reservation, { foreignKey: 'user_id' })
Reservation.belongsTo(User, { foreignKey: 'user_id' })

// ================= LOCAL - RESERVATION =================
Local.hasMany(Reservation, { foreignKey: 'local_id' })
Reservation.belongsTo(Local, { foreignKey: 'local_id' })

// ================= RESERVATION - DECORATION (M:N) =================
Reservation.belongsToMany(Decoration, {
  through: ReservationDecoration,
  foreignKey: 'reservation_id'
})

Decoration.belongsToMany(Reservation, {
  through: ReservationDecoration,
  foreignKey: 'decoration_id'
})

// ================= RESERVATION - PAYMENT (1:N) 🔥 =================
Reservation.hasMany(Payment, {
  foreignKey: 'reservation_id',
  onDelete: 'CASCADE'
})

Payment.belongsTo(Reservation, {
  foreignKey: 'reservation_id'
})

// ================= DECORATION - IMAGES =================
Decoration.hasMany(DecorationImage, {
  foreignKey: 'decoration_id',
  as: 'images',
  onDelete: 'CASCADE'
})

DecorationImage.belongsTo(Decoration, {
  foreignKey: 'decoration_id',
  as: 'decoration'
})

export {
  sequelize,
  User,
  Local,
  Decoration,
  Reservation,
  ReservationDecoration,
  DecorationImage,
  Payment
}
