const {
  saveAnswer,
  getAnswers
} = require('./answer.controller')

const authMiddleware = require('../../middleware/auth')

async function answerRoutes(fastify, options) {

  // save jawaban
  fastify.post('/answers', {
    preHandler: [authMiddleware]
  }, saveAnswer)

  // ambil jawaban
  fastify.get('/answers', {
    preHandler: [authMiddleware]
  }, getAnswers)
}

module.exports = answerRoutes