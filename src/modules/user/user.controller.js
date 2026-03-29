const bcrypt = require('bcrypt')

// GET semua user (admin)
async function getUsers(request, reply) {
  const result = await request.server.db.query('SELECT id, name, email, role FROM users')
  return result.rows
}

// CREATE user (admin)
async function createUser(request, reply) {
  const { name, email, password, role } = request.body

  const hashedPassword = await bcrypt.hash(password, 10)

  await request.server.db.query(
    'INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4)',
    [name, email, hashedPassword, role]
  )

  return { message: 'User berhasil dibuat oleh admin' }
}

// UPDATE user
async function updateUser(request, reply) {
  const { id } = request.params
  const { name, role } = request.body

  await request.server.db.query(
    'UPDATE users SET name=$1, role=$2 WHERE id=$3',
    [name, role, id]
  )

  return { message: 'User berhasil diupdate' }
}

// DELETE user
async function deleteUser(request, reply) {
  const { id } = request.params

  await request.server.db.query(
    'DELETE FROM users WHERE id=$1',
    [id]
  )

  return { message: 'User berhasil dihapus' }
}

module.exports = {
  getUsers,
  createUser,
  updateUser,
  deleteUser
}