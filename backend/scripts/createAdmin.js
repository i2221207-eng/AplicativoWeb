import bcrypt from 'bcrypt'
import db from '../src/config/database.js'
import User from '../src/models/User.js'

const createAdmin = async () => {
  try {
    await db.authenticate()

    const email = 'admin@wils.com'
    const password = 'admin123' // STRING

    const hashedPassword = await bcrypt.hash(password, 10)

    const exists = await User.findOne({ where: { email } })
    if (exists) {
      console.log('⚠️ El admin ya existe')
      process.exit(0)
    }

    await User.create({
  name: 'Administrador',
  email,
  phone: '999999999', // 👈 requerido por el modelo
  password: hashedPassword,
  role: 'admin'
})


    console.log('✅ Admin creado correctamente')
    console.log('📧 Email:', email)
    console.log('🔑 Password:', password)

    process.exit(0)
  } catch (error) {
    console.error('❌ Error:', error)
    process.exit(1)
  }
}

createAdmin()
