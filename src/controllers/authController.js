const User = require('../models/user')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' })
const normalize = (body) => ({
  name: body.name,
  email: (body.email || body.userId || body.employeeId || '').toString().trim().toLowerCase(),
  password: body.password,
  role: (body.role || 'worker').toString().toLowerCase(),
  hourlyRate: Number(body.hourlyRate) || 0,
})
const register = async (req, res) => {
  try {
    const data = normalize(req.body)
    if (!data.name || !data.email || !data.password) return res.status(400).json({ message: 'Missing required fields' })
    if (await User.findOne({ email: data.email })) return res.status(400).json({ message: 'this user already exist' })
    const hashedPassword = await bcrypt.hash(data.password, await bcrypt.genSalt(10))
    const user = await User.create({ ...data, password: hashedPassword })
    res.status(201).json({ _id: user._id, name: user.name, email: user.email, role: user.role, token: generateToken(user._id) })
  } catch (e) { res.status(500).json({ message: e.message }) }
}
const login = async (req, res) => {
  try {
    const { email, password } = normalize(req.body)
    const user = await User.findOne({ email })
    if (!user || !(await bcrypt.compare(password || '', user.password))) return res.status(401).json({ message: 'invalid Credentials' })
    res.json({ _id: user._id, name: user.name, email: user.email, role: user.role, token: generateToken(user._id) })
  } catch (e) { res.status(500).json({ message: e.message }) }
}
module.exports = { register, login }
