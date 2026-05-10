import { NextResponse } from 'next/server';
import pool from '@/lib/mysql';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const minCgpa = searchParams.get('minCgpa') || 0;

    const db = await pool.getConnection();
    
    const [jobs] = await db.execute(`
      SELECT j.*, r.company_name, r.website 
      FROM Jobs j
      JOIN Recruiters r ON j.recruiter_id = r.recruiter_id
      WHERE j.min_cgpa <= ?
      ORDER BY j.created_at DESC
    `, [minCgpa]);
    
    db.release();

    return NextResponse.json({ success: true, data: jobs });
  } catch (error: any) {
    console.error("Database Error:", error);
    return NextResponse.json({ success: false, error: 'Failed to fetch jobs' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { recruiter_id, title, description, min_cgpa, required_skills, salary_package, application_deadline } = body;

    const db = await pool.getConnection();
    const [result]: any = await db.execute(
      `INSERT INTO Jobs (recruiter_id, title, description, min_cgpa, required_skills, salary_package, application_deadline) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [recruiter_id, title, description, min_cgpa, required_skills, salary_package, application_deadline]
    );
    
    db.release();

    return NextResponse.json({ success: true, job_id: result.insertId }, { status: 201 });
  } catch (error: any) {
    console.error("Database Error:", error);
    return NextResponse.json({ success: false, error: 'Failed to post job' }, { status: 500 });
  }
}
