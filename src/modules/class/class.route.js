const {
  getClasses,
  createClass
} = require('./class.controller')

const authMiddleware = require('../../middleware/auth')
const roleMiddleware = require('../../middleware/role')

async function classRoutes(fastify, options) {

  // semua login bisa lihat kelas
  fastify.get('/classes', {
    preHandler: [authMiddleware]
  }, getClasses)

  // hanya admin bisa buat kelas
  fastify.post('/classes', {
    preHandler: [authMiddleware, roleMiddleware(['admin'])]
  }, createClass)
}

module.exports = classRoutes