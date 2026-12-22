const express = require('express')
const dotenv = require('dotenv')
const connectDB = require('./src/config/db')
dotenv.config()
let dbPromise
function ensureDB() {
  if (!dbPromise) dbPromise = connectDB()
  return dbPromise
}
const app = express()
const allowedOrigins = (process.env.CLIENT_URL || 'https://iwms-wheat.vercel.app,http://localhost:5173').split(',').map((o) => o.trim())
app.use((req, res, next) => {
  const origin = req.headers.origin
  if (origin && allowedOrigins.includes(origin)) {
    res.header('Access-Control-Allow-Origin', origin)
    res.header('Vary', 'Origin')
  }
  res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS')
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  if (req.method === 'OPTIONS') return res.sendStatus(204)
  next()
})
app.use(express.json())
app.use(async (req, res, next) => {
  try { await ensureDB(); next() } catch (e) { res.status(503).json({ message: 'Database unavailable' }) }
})
app.get('/', (req, res) => res.json({ message: 'IWMS is running' }))
app.get('/api/health', (req, res) => res.json({ status: 'ok', service: 'iwms' }))
app.use('/api/auth', require('./src/routes/authRoutes'))
app.use('/api/job-orders', require('./src/routes/jobOrders'))
app.use('/api/inventory', require('./src/routes/inventoryRoutes'))
app.use('/api/production', require('./src/routes/productionRoutes'))
app.use('/api/invoices', require('./src/routes/invoiceRoutes'))
app.use('/api/reports', require('./src/routes/reportRoutes'))
app.use('/api/customer', require('./src/routes/customerRoutes'))
app.use('/api/attendance', require('./src/routes/attendanceRoutes'))
if (require.main === module) {
  const PORT = process.env.PORT || 5000
  ensureDB().then(() => app.listen(PORT, () => console.log('The Server Started and RBNA YSTR')))
}
module.exports = app
