// GET semua kelas
async function getClasses(request, reply) {
  const result = await request.server.db.query('SELECT * FROM classes')
  return result.rows
}

// CREATE kelas
async function createClass(request, reply) {
  const { name } = request.body

  await request.server.db.query(
    'INSERT INTO classes (name) VALUES ($1)',
    [name]
  )

  return { message: 'Kelas berhasil dibuat' }
}

module.exports = {
  getClasses,
  createClass
}