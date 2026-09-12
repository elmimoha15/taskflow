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

// FIXED → INJECTION_SQL: parameterized query — user input is bound, never concatenated.
export async function getTasksForOwner(userId: string) {
  return query('SELECT * FROM tasks WHERE owner_id = $1', [userId]);
}

// SEEDED VULN → INJECTION_SQL: user input concatenated straight into the SQL string.
export async function searchTasks(title: string) {
  return query(`SELECT * FROM tasks WHERE title ILIKE '%${title}%' ORDER BY created_at DESC`);
}
