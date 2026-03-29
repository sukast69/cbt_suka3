// ==========================================
// 1. FUNGSI START EXAM
// ==========================================
async function startExam(request, reply) {
  const { exam_id } = request.body
  const userId = request.user.id

  // cek apakah sudah ada session
  const existing = await request.server.db.query(
    'SELECT * FROM exam_sessions WHERE user_id=$1 AND exam_id=$2 AND status=$3',
    [userId, exam_id, 'ongoing']
  )

  if (existing.rows.length > 0) {
    return { message: 'Ujian sudah dimulai', session: existing.rows[0] }
  }

  // ambil data exam
  const examResult = await request.server.db.query(
    'SELECT * FROM exams WHERE id=$1',
    [exam_id]
  )

  const exam = examResult.rows[0]

  if (!exam) {
    return reply.code(404).send({ message: 'Ujian tidak ditemukan' })
  }

  const now = new Date()

  // validasi waktu
  if (now < exam.start_time) {
    return reply.code(400).send({ message: 'Ujian belum dimulai' })
  }

  if (now > exam.end_time) {
    return reply.code(400).send({ message: 'Ujian sudah berakhir' })
  }

  if (request.user.class_id !== exam.class_id) {
    return reply.code(403).send({ message: 'Ujian bukan untuk kelas anda' })
  }

  // hitung end time berdasarkan durasi dan pastikan tidak melebihi jam tutup ujian
  const calculatedEndTime = new Date(now.getTime() + exam.duration * 60000)
  const endTime = calculatedEndTime > exam.end_time ? exam.end_time : calculatedEndTime

  const result = await request.server.db.query(
    `INSERT INTO exam_sessions (user_id, exam_id, start_time, end_time, status)
     VALUES ($1,$2,$3,$4,$5) RETURNING *`,
    [userId, exam_id, now, endTime, 'ongoing']
  )

  return {
    message: 'Ujian dimulai',
    session: result.rows[0]
  }
}


// ==========================================
// 2. FUNGSI SUBMIT EXAM
// ==========================================
async function submitExam(request, reply) {
  const { session_id } = request.body
  const userId = request.user.id // Pastikan ambil userId dari token

  // 1. CEK SESSION (Posisinya dipindah ke DALAM fungsi, di paling atas)
  const sessionCheck = await request.server.db.query(
    'SELECT * FROM exam_sessions WHERE id=$1 AND user_id=$2',
    [session_id, userId]
  )

  if (!sessionCheck.rows.length) {
    return reply.code(404).send({ message: 'Session tidak valid atau tidak ditemukan' })
  }

  if (sessionCheck.rows[0].status === 'submitted') {
    return reply.code(400).send({ message: 'Ujian sudah disubmit sebelumnya' })
  }

  // 2. Ambil semua jawaban user
  const answers = await request.server.db.query(
    `SELECT a.question_id, a.answer, q.correct_answer
     FROM answers a
     JOIN questions q ON a.question_id = q.id
     WHERE a.session_id = $1`,
    [session_id]
  )

  let correct = 0

  answers.rows.forEach(item => {
    if (item.answer === item.correct_answer) {
      correct++
    }
  })

  const total = answers.rows.length
  const score = total > 0 ? Math.round((correct / total) * 100) : 0

  // 3. Simpan hasil
  await request.server.db.query(
    `INSERT INTO results (session_id, score, total_questions, correct_answers)
     VALUES ($1,$2,$3,$4)`,
    [session_id, score, total, correct]
  )

  // 4. Update status session menjadi submitted
  await request.server.db.query(
    `UPDATE exam_sessions SET status='submitted' WHERE id=$1`,
    [session_id]
  )

  return {
    message: 'Ujian selesai',
    score,
    correct,
    total
  }
}

// ==========================================
// 3. EXPORT KEDUA FUNGSI
// ==========================================
module.exports = { 
  startExam, 
  submitExam 
}