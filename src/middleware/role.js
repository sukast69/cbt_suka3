function roleMiddleware(allowedRoles) {
  return async function (request, reply) {
    const user = request.user

    if (!allowedRoles.includes(user.role)) {
      return reply.code(403).send({ message: 'Forbidden' })
    }
  }
}

module.exports = roleMiddleware