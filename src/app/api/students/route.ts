import { NextResponse } from 'next/server';
import pool from '@/lib/mysql';

// GET all students
export async function GET() {
  try {
    const db = await pool.getConnection();
    
    // Join Users and Students to get full details
    const [students] = await db.execute(`
      SELECT s.*, u.email, 
        (SELECT p.final_package FROM Placement_Records p WHERE p.student_id = s.student_id LIMIT 1) as final_package
      FROM Students s
      JOIN Users u ON s.student_id = u.user_id
      ORDER BY s.cgpa DESC
    `);
    
    db.release();

    return NextResponse.json({ success: true, data: students });
  } catch (error: any) {
    console.error("Database Error:", error);
    return NextResponse.json({ success: false, error: 'Failed to fetch students' }, { status: 500 });
  }
}

// POST new student
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password, full_name, usn, department, cgpa, phone, skills, resume_url } = body;

    const db = await pool.getConnection();
    await db.beginTransaction();

    try {
      // 1. Insert into Users
      const [userResult]: any = await db.execute(
        `INSERT INTO Users (email, password_hash, role) VALUES (?, ?, 'STUDENT')`,
        [email, password] // In reality, hash password first
      );
      const studentId = userResult.insertId;

      // 2. Insert into Students
      await db.execute(
        `INSERT INTO Students (student_id, full_name, usn, department, cgpa, phone, skills, resume_url) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [studentId, full_name, usn, department, cgpa, phone, skills, resume_url]
      );

      await db.commit();
      db.release();

      return NextResponse.json({ success: true, message: 'Student registered successfully', student_id: studentId }, { status: 201 });
    } catch (err) {
      await db.rollback();
      db.release();
      throw err;
    }
  } catch (error: any) {
    console.error("Registration Error:", error);
    return NextResponse.json({ success: false, error: 'Failed to register student' }, { status: 500 });
  }
}
