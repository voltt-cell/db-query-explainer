import pg from 'pg'
const { Pool } = pg

import { config } from 'dotenv'

config()

export const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
})

// Quick check function
export async function checkConnection() {
    try {
        const res = await pool.query('SELECT NOW()')
        console.log('Database connected:', res.rows[0])
        return true
    } catch (err) {
        console.error('Database connection error:', err)
        return false
    }
}
