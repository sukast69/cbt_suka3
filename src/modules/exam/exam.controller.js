// GET semua ujian
async function getExams(request, reply) {
  const result = await request.server.db.query('SELECT * FROM exams ORDER BY id DESC')
  return result.rows
}

// CREATE ujian
async function createExam(request, reply) {
  const { title, description, duration, start_time, end_time } = request.body
  const userId = request.user.id

  await request.server.db.query(
    `INSERT INTO exams (title, description, duration, start_time, end_time, created_by)
     VALUES ($1, $2, $3, $4, $5, $6)`,
    [title, description, duration, start_time, end_time, userId]
  )

  return { message: 'Ujian berhasil dibuat' }
}

// UPDATE ujian
async function updateExam(request, reply) {
  const { id } = request.params
  const { title, description, duration, start_time, end_time } = request.body

  await request.server.db.query(
    `UPDATE exams 
     SET title=$1, description=$2, duration=$3, start_time=$4, end_time=$5
     WHERE id=$6`,
    [title, description, duration, start_time, end_time, id]
  )

  return { message: 'Ujian berhasil diupdate' }
}

// DELETE ujian
async function deleteExam(request, reply) {
  const { id } = request.params

  await request.server.db.query(
    'DELETE FROM exams WHERE id=$1',
    [id]
  )

  return { message: 'Ujian berhasil dihapus' }
}

module.exports = {
  getExams,
  createExam,
  updateExam,
  deleteExam
}