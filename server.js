require('dotenv').config()
const app = require('./app')

const startServer = async () => {
  try {
    const port = process.env.APP_PORT || 4200
    const host = '127.0.0.1'   // serveur accessible seulement en local

    await app.listen({ port, host })

    console.log(`🚀 Server running on http://${host}:${port}`)
    console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`)
    console.log(`🗄 Database: ${process.env.DB_HOST}:${process.env.DB_PORT}`)

  } catch (err) {
    console.error(err)
    process.exit(1)
  }
}

startServer()