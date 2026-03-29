const {
  getExams,
  createExam,
  updateExam,
  deleteExam
} = require('./exam.controller')

const authMiddleware = require('../../middleware/auth')
const roleMiddleware = require('../../middleware/role')

async function examRoutes(fastify, options) {

  // semua user login bisa lihat
  fastify.get('/exams', {
    preHandler: [authMiddleware]
  }, getExams)

  // admin & guru bisa buat
  fastify.post('/exams', {
    preHandler: [authMiddleware, roleMiddleware(['admin', 'guru'])]
  }, createExam)

  // admin & guru bisa update
  fastify.put('/exams/:id', {
    preHandler: [authMiddleware, roleMiddleware(['admin', 'guru'])]
  }, updateExam)

  // hanya admin bisa hapus
  fastify.delete('/exams/:id', {
    preHandler: [authMiddleware, roleMiddleware(['admin'])]
  }, deleteExam)
}

module.exports = examRoutes