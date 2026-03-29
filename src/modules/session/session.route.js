const authMiddleware = require('../../middleware/auth')
const { startExam, submitExam } = require('./session.controller')

async function sessionRoutes(fastify, options) {

  // Endpoint untuk memulai ujian
  fastify.post('/exam/start', {
    preHandler: [authMiddleware]
  }, startExam)

  // Endpoint untuk mengumpulkan ujian
  fastify.post('/exam/submit', {
    preHandler: [authMiddleware]
  }, submitExam)
  
}

module.exports = sessionRoutes