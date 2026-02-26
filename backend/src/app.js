import express from 'express'
import cors from 'cors'
import path from 'path'
import { fileURLToPath } from 'url'

import authRoutes from './routes/auth.routes.js'
import reservationRoutes from './routes/reservation.routes.js'
import localRoutes from './routes/local.routes.js'
import decorationRoutes from './routes/decoration.routes.js'
import decorationImageRoutes from './routes/decorationImage.routes.js'

const app = express()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// =============================
// MIDDLEWARES
// =============================
app.use(cors({
  origin: "*",
  credentials: true
}))

app.use(express.json())

// =============================
// ARCHIVOS ESTÁTICOS (IMÁGENES)
// =============================
// 📂 backend/uploads/...
app.use('/uploads', express.static(path.join(__dirname, '../uploads')))

// =============================
// RUTAS API
// =============================
app.use('/api/auth', authRoutes)
app.use('/api/reservations', reservationRoutes)
app.use('/api/locals', localRoutes)
app.use('/api/decorations', decorationRoutes)
app.use('/api/decorations', decorationImageRoutes)

// =============================
// TEST
// =============================
app.get('/', (req, res) => {
  res.json({ message: 'API WILS funcionando' })
})

export default app
