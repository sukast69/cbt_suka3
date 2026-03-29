// SAVE / UPDATE JAWABAN
async function saveAnswer(request, reply) {
  const { session_id, question_id, answer } = request.body

  // upsert (insert atau update)
  await request.server.db.query(
    `
    INSERT INTO answers (session_id, question_id, answer)
    VALUES ($1, $2, $3)
    ON CONFLICT (session_id, question_id)
    DO UPDATE SET answer = EXCLUDED.answer
    `,
    [session_id, question_id, answer]
  )

  return { message: 'Jawaban tersimpan' }
}

// GET JAWABAN (untuk load ulang)
async function getAnswers(request, reply) {
  const { session_id } = request.query

  const result = await request.server.db.query(
    'SELECT * FROM answers WHERE session_id=$1',
    [session_id]
  )

  return result.rows
}

module.exports = {
  saveAnswer,
  getAnswers
}