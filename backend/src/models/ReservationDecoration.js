import { DataTypes } from 'sequelize'
import sequelize from '../config/database.js'

const ReservationDecoration = sequelize.define('ReservationDecoration', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  }
}, {
  tableName: 'reservation_decorations',
  timestamps: false
})

export default ReservationDecoration
