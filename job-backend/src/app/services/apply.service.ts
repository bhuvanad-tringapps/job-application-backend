import pool from "../lib/db"

export const createApplicationService = async (data: any) => {
  const query = `
    INSERT INTO job_applications
    (full_name, email, phone, age, gender, position,
     experience_level, skills, available_date,
     expected_salary, resume_url, cover_letter)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
    RETURNING *;
  `

  const values = [
    data.fullName,
    data.email,
    data.phone,
    data.age,
    data.gender,
    data.position,
    data.experienceLevel,
    data.skills.join(", "),
    data.availableDate,
    data.expectedSalary,
    data.resumeUrl,
    data.coverLetter,
  ]

  const result = await pool.query(query, values)
  return result.rows[0]
}
