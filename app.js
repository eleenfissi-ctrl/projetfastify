const fastify = require('fastify')({ logger: true })
const path = require('path')

fastify.register(require('@fastify/static'), {
  root: path.join(__dirname, 'public'),
  prefix: '/' // optionnel
})

fastify.register(require('@fastify/cors'), {
  origin: true
})

fastify.register(require('./plugins/db'))

fastify.register(require('./routes/userroute'), { prefix: '/api' })

module.exports = fastify
