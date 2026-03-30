const fp = require('fastify-plugin')

function dbConnector(fastify, options, done) {
  fastify.register(require('@fastify/mysql'), {
    promise: true,
    host:     process.env.DB_HOST,
    port:     parseInt(process.env.DB_PORT),
    user:     process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
  })

  done()
}

module.exports = fp(dbConnector)