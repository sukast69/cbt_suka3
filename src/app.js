const fastify = require('fastify')({
    logger: true,
    ignoreTrailingSlash: true
})

const redis = require('./plugins/redis')
const db = require('./config/database')
const jwt = require('@fastify/jwt')
const userRoutes = require('./modules/user/user.route')
const examRoutes = require('./modules/exam/exam.route')
const classRoutes = require('./modules/class/class.route')
const authRoutes = require('./modules/auth/auth.route')
const authMiddleware = require('./middleware/auth')
const roleMiddleware = require('./middleware/role')
const questionRoutes = require('./modules/question/question.route')
const sessionRoutes = require('./modules/session/session.route')
const answerRoutes = require('./modules/answer/answer.route')

fastify.register(jwt, {
    secret: 'supersecret'
})

fastify.decorate('redis', redis)
fastify.decorate('db', db)
fastify.register(authRoutes)
fastify.register(userRoutes)
fastify.register(examRoutes)
fastify.register(questionRoutes)
fastify.register(sessionRoutes)
fastify.register(classRoutes)
fastify.register(answerRoutes)

fastify.get('/', async () => {
    return { message: 'CBT API running' }
})

fastify.get('/protected', { preHandler: authMiddleware }, async (request, reply) => {
    return {
        message: 'Kamu berhasil akses endpoint protected',
        user: request.user
    }
})


fastify.get(
    '/admin-only',
    {
        preHandler: [authMiddleware, roleMiddleware(['admin'])]
    },
    async (request, reply) => {
        return { message: 'Hanya admin yang bisa akses' }
    }
)


fastify.get('/test-db', async (request, reply) => {
    try {
        const result = await fastify.db.query('SELECT NOW()')
        return result.rows
    } catch (err) {
        return { error: err.message }
    }
})


fastify.get('/test-redis', async (request, reply) => {
    try {
        await fastify.redis.set('test_key', 'CBT Redis OK')
        const value = await fastify.redis.get('test_key')

        return { value }
    } catch (err) {
        return { error: err.message }
    }
})

module.exports = fastify