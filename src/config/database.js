const { Pool } = require('pg')

const pool = new Pool({
  host: 'localhost',
  port: 5432,
  user: 'postgres',
  password: '1915101036', // sesuaikan
  database: 'cbt_db'
})

module.exports = pool