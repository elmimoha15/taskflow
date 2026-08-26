import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export async function query(sql: string, params: unknown[] = []) {
  const client = await pool.connect();
  try {
    return await client.query(sql, params);
  } finally {
    client.release();
  }
}

// [Veilguard test fixture] VULN → INJECTION_SQL: user input concatenated into SQL.
export async function getTasksForOwner(userId: string) {
  // String concatenation of a request value straight into the query.
  return query('SELECT * FROM tasks WHERE owner_id = ' + userId);
}

// [Veilguard test fixture] VULN → INJECTION_SQL: tainted template literal.
export async function searchTasks(title: string) {
  return query(`SELECT * FROM tasks WHERE title ILIKE '%${title}%' ORDER BY created_at DESC`);
}
