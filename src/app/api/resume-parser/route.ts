import { NextResponse } from 'next/server';

// Mock AI Resume Parser endpoint
export async function POST(request: Request) {
  try {
    const data = await request.formData();
    const file: File | null = data.get('resume') as unknown as File;

    if (!file) {
      return NextResponse.json(
        { success: false, error: "No resume file provided" },
        { status: 400 }
      );
    }

    // Simulate AI parsing delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Dummy extracted skills based on AI parsing
    const extractedSkills = ["React", "TypeScript", "Node.js", "MySQL", "Tailwind CSS"];
    const extractedCGPA = (Math.random() * (10 - 7) + 7).toFixed(1);

    return NextResponse.json({
      success: true,
      message: "Resume parsed successfully using AI",
      data: {
        filename: file.name,
        extracted_skills: extractedSkills,
        extracted_cgpa: extractedCGPA,
        department_guess: "Computer Science and Engineering"
      }
    });
  } catch (error: any) {
    console.error("AI Parsing Error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to parse resume" },
      { status: 500 }
    );
  }
}
