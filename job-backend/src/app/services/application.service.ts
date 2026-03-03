import pool from "../lib/db"

export const getAllApplications = async () => {
  const query = `SELECT * FROM job_applications ORDER BY id DESC;`
  const result = await pool.query(query)
  return result.rows
}