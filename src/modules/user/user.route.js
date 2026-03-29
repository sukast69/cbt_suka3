const {
  getUsers,
  createUser,
  updateUser,
  deleteUser
} = require('./user.controller')

const authMiddleware = require('../../middleware/auth')
const roleMiddleware = require('../../middleware/role')

async function userRoutes(fastify, options) {
  // hanya admin
  fastify.get('/users', {
    preHandler: [authMiddleware, roleMiddleware(['admin'])]
  }, getUsers)

  fastify.post('/users', {
    preHandler: [authMiddleware, roleMiddleware(['admin'])]
  }, createUser)

  fastify.put('/users/:id', {
    preHandler: [authMiddleware, roleMiddleware(['admin'])]
  }, updateUser)

  fastify.delete('/users/:id', {
    preHandler: [authMiddleware, roleMiddleware(['admin'])]
  }, deleteUser)
}

module.exports = userRoutes