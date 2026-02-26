import { DataTypes } from 'sequelize'
import sequelize from '../config/database.js'

const Reservation = sequelize.define('Reservation', {
  event_date: DataTypes.DATEONLY,
  event_address: DataTypes.STRING,
  total_price: DataTypes.DECIMAL,
  status: DataTypes.ENUM('pending','partial_paid','paid','cancelled')
})

export default Reservation
