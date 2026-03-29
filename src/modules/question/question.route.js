const {
  getQuestions,
  createQuestion,
  updateQuestion,
  deleteQuestion
} = require('./question.controller')

const authMiddleware = require('../../middleware/auth')
const roleMiddleware = require('../../middleware/role')

async function questionRoutes(fastify, options) {

  // ambil soal (semua login boleh)
  fastify.get('/questions', {
    preHandler: [authMiddleware]
  }, getQuestions)

  // buat soal (admin & guru)
  fastify.post('/questions', {
    preHandler: [authMiddleware, roleMiddleware(['admin', 'guru'])]
  }, createQuestion)

  // update soal
  fastify.put('/questions/:id', {
    preHandler: [authMiddleware, roleMiddleware(['admin', 'guru'])]
  }, updateQuestion)

  // delete soal (admin saja)
  fastify.delete('/questions/:id', {
    preHandler: [authMiddleware, roleMiddleware(['admin'])]
  }, deleteQuestion)
}

module.exports = questionRoutes