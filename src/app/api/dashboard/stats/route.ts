import { NextResponse } from 'next/server';
import pool from '@/lib/mysql';

export async function GET() {
  try {
    const db = await pool.getConnection();
    
    // Complex Query 1: Get Total Placed Students vs Total Students
    const [placementStats] = await db.execute(`
      SELECT 
        (SELECT COUNT(*) FROM Students) as total_students,
        (SELECT COUNT(DISTINCT student_id) FROM Applications WHERE status = 'HIRED') as placed_students,
        (SELECT AVG(final_package) FROM Placement_Records) as avg_package
    `);

    // Complex Query 2: Get Top Recruiters (GROUP BY and ORDER BY)
    const [topRecruiters] = await db.execute(`
      SELECT r.company_name, COUNT(p.record_id) as hires
      FROM Recruiters r
      JOIN Jobs j ON r.recruiter_id = j.recruiter_id
      LEFT JOIN Placement_Records p ON j.job_id = p.job_id
      GROUP BY r.recruiter_id
      ORDER BY hires DESC
      LIMIT 5
    `);

    // Complex Query 3: Placement Trends by Month
    const [placementTrends] = await db.execute(`
      SELECT 
        DATE_FORMAT(offer_date, '%b') as month,
        COUNT(record_id) as count
      FROM Placement_Records
      WHERE YEAR(offer_date) = YEAR(CURRENT_DATE())
      GROUP BY MONTH(offer_date)
      ORDER BY MONTH(offer_date)
    `);

    db.release();

    return NextResponse.json({
      success: true,
      data: {
        stats: (placementStats as any[])[0],
        topRecruiters: topRecruiters,
        trends: placementTrends
      }
    });

  } catch (error: any) {
    console.error("Database Error:", error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch dashboard stats' },
      { status: 500 }
    );
  }
}
