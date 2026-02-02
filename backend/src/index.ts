import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { Client } from 'pg'
import { config } from 'dotenv'

config()

const app = new Hono()

app.use('/*', cors())

app.get('/', (c) => {
    return c.text('Database Query Explainer API')
})

import { QueryExecutor } from './analyzer.js';
import { ExplanationEngine } from './engine/rules.js';

const executor = new QueryExecutor();
const engine = new ExplanationEngine();

app.post('/api/analyze', async (c) => {
    try {
        const { query } = await c.req.json()

        if (!query) return c.json({ error: "Query is required" }, 400);

        const plan = await executor.analyzeQuery(query);
        const result = engine.analyze(plan);

        return c.json({
            original_query: query,
            ...result
        })
    } catch (err: any) {
        console.error(err)
        return c.json({ error: err.message || 'Failed to analyze query' }, 500)
    }
})

// Database connection placeholder
const db = new Client({
    connectionString: process.env.DATABASE_URL
})

import { serve } from '@hono/node-server'

const port = Number(process.env.PORT) || 3001
console.log(`Server is running on port ${port}`)

serve({
    fetch: app.fetch,
    port
})
