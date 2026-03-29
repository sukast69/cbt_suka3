async function authMiddleware(request, reply) {
  try {
    await request.jwtVerify()
  } catch (err) {
    return reply.code(401).send({ message: 'Unauthorized' })
  }
}

module.exports = authMiddleware