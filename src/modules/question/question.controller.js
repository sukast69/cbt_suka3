// GET soal berdasarkan exam
async function getQuestions(request, reply) {
  const { exam_id } = request.query

  const result = await request.server.db.query(
    'SELECT * FROM questions WHERE exam_id=$1',
    [exam_id]
  )

  return result.rows
}

// CREATE soal
async function createQuestion(request, reply) {
  const {
    exam_id,
    question,
    option_a,
    option_b,
    option_c,
    option_d,
    option_e,
    correct_answer
  } = request.body

  await request.server.db.query(
    `INSERT INTO questions 
    (exam_id, question, option_a, option_b, option_c, option_d, option_e, correct_answer)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
    [exam_id, question, option_a, option_b, option_c, option_d, option_e, correct_answer]
  )

  return { message: 'Soal berhasil dibuat' }
}

// UPDATE soal
async function updateQuestion(request, reply) {
  const { id } = request.params
  const {
    question,
    option_a,
    option_b,
    option_c,
    option_d,
    option_e,
    correct_answer
  } = request.body

  await request.server.db.query(
    `UPDATE questions SET 
     question=$1, option_a=$2, option_b=$3, option_c=$4, option_d=$5, option_e=$6, correct_answer=$7
     WHERE id=$8`,
    [question, option_a, option_b, option_c, option_d, option_e, correct_answer, id]
  )

  return { message: 'Soal berhasil diupdate' }
}

// DELETE soal
async function deleteQuestion(request, reply) {
  const { id } = request.params

  await request.server.db.query(
    'DELETE FROM questions WHERE id=$1',
    [id]
  )

  return { message: 'Soal berhasil dihapus' }
}

module.exports = {
  getQuestions,
  createQuestion,
  updateQuestion,
  deleteQuestion
}