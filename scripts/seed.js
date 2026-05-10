require('dotenv').config();
const mysql = require('mysql2/promise');

async function seed() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'college_placement',
  });

  console.log('🌱 Connected to database. Starting to seed...');

  try {
    // 1. Seed Users (Students & Recruiters)
    await connection.execute(`
      INSERT IGNORE INTO Users (user_id, email, password_hash, role) VALUES 
      (2, 'rahul.s@college.edu', 'mockhash', 'STUDENT'),
      (3, 'priya.p@college.edu', 'mockhash', 'STUDENT'),
      (4, 'amit.k@college.edu', 'mockhash', 'STUDENT'),
      (5, 'recruiter@google.com', 'mockhash', 'RECRUITER'),
      (6, 'hr@microsoft.com', 'mockhash', 'RECRUITER')
    `);

    // 2. Seed Students
    await connection.execute(`
      INSERT IGNORE INTO Students (student_id, full_name, usn, department, cgpa, phone, skills, resume_url) VALUES 
      (2, 'Rahul Sharma', '1RV20CS001', 'Computer Science', 9.2, '9876543210', 'React, Node.js, MongoDB, C++', 'https://resume.com/rahul'),
      (3, 'Priya Patel', '1RV20IS045', 'Information Science', 8.8, '9876543211', 'Python, Machine Learning, SQL', 'https://resume.com/priya'),
      (4, 'Amit Kumar', '1RV20EC023', 'Electronics', 8.5, '9876543212', 'Verilog, C, IoT, Embedded Systems', 'https://resume.com/amit')
    `);

    // 3. Seed Recruiters
    await connection.execute(`
      INSERT IGNORE INTO Recruiters (recruiter_id, company_name, contact_person, phone, website) VALUES 
      (5, 'Google', 'Sundar P.', '1112223334', 'https://google.com/careers'),
      (6, 'Microsoft', 'Satya N.', '5556667778', 'https://careers.microsoft.com')
    `);

    // 4. Seed Jobs
    await connection.execute(`
      INSERT IGNORE INTO Jobs (job_id, recruiter_id, title, description, min_cgpa, required_skills, salary_package, application_deadline) VALUES 
      (1, 5, 'Software Development Engineer (SDE-1)', 'Build scalable backend systems.', 8.5, 'React, Node.js, System Design', 25.0, '2026-06-01'),
      (2, 6, 'Data Scientist', 'Train machine learning models.', 8.0, 'Python, Machine Learning, SQL', 22.0, '2026-06-15')
    `);

    // 5. Seed Applications
    await connection.execute(`
      INSERT IGNORE INTO Applications (application_id, job_id, student_id, status) VALUES 
      (1, 1, 2, 'HIRED'),
      (2, 2, 3, 'APPLIED'),
      (3, 1, 4, 'INTERVIEW')
    `);

    // 6. Seed Placement Records
    await connection.execute(`
      INSERT IGNORE INTO Placement_Records (record_id, student_id, job_id, final_package, offer_date) VALUES 
      (1, 2, 1, 25.0, '2026-05-01')
    `);

    console.log('✅ Database seeded successfully with dummy data!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await connection.end();
  }
}

seed();
