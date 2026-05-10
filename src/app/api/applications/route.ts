import { NextResponse } from 'next/server';
import pool from '@/lib/mysql';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const recruiterId = searchParams.get('recruiterId');
    const studentId = searchParams.get('studentId');

    const db = await pool.getConnection();
    
    let query = `
      SELECT a.*, j.title as job_title, r.company_name, s.full_name as student_name, s.usn, s.cgpa
      FROM Applications a
      JOIN Jobs j ON a.job_id = j.job_id
      JOIN Recruiters r ON j.recruiter_id = r.recruiter_id
      JOIN Students s ON a.student_id = s.student_id
      WHERE 1=1
    `;
    const params: any[] = [];

    if (recruiterId) {
      query += ` AND j.recruiter_id = ?`;
      params.push(recruiterId);
    }
    if (studentId) {
      query += ` AND a.student_id = ?`;
      params.push(studentId);
    }

    query += ` ORDER BY a.applied_at DESC`;

    const [applications] = await db.execute(query, params);
    db.release();

    return NextResponse.json({ success: true, data: applications });
  } catch (error: any) {
    console.error("Database Error:", error);
    return NextResponse.json({ success: false, error: 'Failed to fetch applications' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { application_id, status } = body;

    const db = await pool.getConnection();
    await db.execute(
      `UPDATE Applications SET status = ? WHERE application_id = ?`,
      [status, application_id]
    );
    
    // If status is HIRED, also insert into Placement_Records
    if (status === 'HIRED') {
      // First get the student_id and job_id
      const [app]: any = await db.execute(`SELECT student_id, job_id FROM Applications WHERE application_id = ?`, [application_id]);
      if (app.length > 0) {
        // Get the package from the Job
        const [job]: any = await db.execute(`SELECT salary_package FROM Jobs WHERE job_id = ?`, [app[0].job_id]);
        
        await db.execute(
          `INSERT IGNORE INTO Placement_Records (student_id, job_id, final_package, offer_date) VALUES (?, ?, ?, CURRENT_DATE())`,
          [app[0].student_id, app[0].job_id, job[0]?.salary_package || 0]
        );
      }
    }

    db.release();

    return NextResponse.json({ success: true, message: 'Application updated' });
  } catch (error: any) {
    console.error("Database Error:", error);
    return NextResponse.json({ success: false, error: 'Failed to update application' }, { status: 500 });
  }
}
