import { pool } from './db.js';
import { ExplainOutput } from './engine/types.js';

export class QueryExecutor {
    async analyzeQuery(query: string): Promise<ExplainOutput> {
        const client = await pool.connect();
        try {
            await client.query('BEGIN');

            // Safety check: Basic keyword filtering (optional, but good practice)
            // We rely on ROLLBACK for data safety, but blocking some things is good.
            const normalized = query.trim().toUpperCase();
            if (normalized.startsWith('DROP ') || normalized.startsWith('GRANT ') || normalized.startsWith('REVOKE ')) {
                throw new Error("DDL/DCL commands are restricted in this demo tool.");
            }

            const explainQuery = `EXPLAIN (ANALYZE, COSTS, VERBOSE, BUFFERS, FORMAT JSON) ${query}`;
            const result = await client.query(explainQuery);

            // The result of EXPLAIN ... FORMAT JSON is a single row with a single column (usually 'QUERY PLAN')
            // containing the JSON array.
            const plan = result.rows[0]["QUERY PLAN"][0];

            return plan as ExplainOutput;
        } catch (e) {
            throw e;
        } finally {
            await client.query('ROLLBACK'); // Always rollback to prevent changes
            client.release();
        }
    }
}
