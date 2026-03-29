const bcrypt = require('bcrypt')

async function register(request, reply) {
  const { name, email, password, role } = request.body

  const hashedPassword = await bcrypt.hash(password, 10)

  await request.server.db.query(
    'INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4)',
    [name, email, hashedPassword, role]
  )

  return { message: 'User berhasil dibuat' }
}

async function login(request, reply) {
  const { email, password } = request.body

  const result = await request.server.db.query(
    'SELECT * FROM users WHERE email=$1',
    [email]
  )

  const user = result.rows[0]

  if (!user) {
    return reply.code(400).send({ message: 'User tidak ditemukan' })
  }

  const match = await bcrypt.compare(password, user.password)

  if (!match) {
    return reply.code(400).send({ message: 'Password salah' })
  }

  const token = request.server.jwt.sign({
    id: user.id,
    role: user.role
  })

  return { token }
}

module.exports = { register, login }