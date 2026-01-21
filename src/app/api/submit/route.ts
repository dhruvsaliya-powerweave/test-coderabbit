import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

interface FormSubmission {
  name: string;
  email: string;
  phone: string;
  address: string;
  submittedAt: string;
}

export async function POST(request: NextRequest) {
  try {
    const data: FormSubmission = await request.json();

    // Validate required fields
    if (!data.name || !data.email || !data.phone || !data.address) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Define the data directory and file path
    const dataDir = path.join(process.cwd(), 'data');
    const filePath = path.join(dataDir, 'submissions.json');

    // Ensure data directory exists
    try {
      await fs.access(dataDir);
    } catch {
      await fs.mkdir(dataDir, { recursive: true });
    }

    // Read existing submissions or initialize empty array
    let submissions: FormSubmission[] = [];
    try {
      const fileContent = await fs.readFile(filePath, 'utf-8');
      submissions = JSON.parse(fileContent);
    } catch {
      // File doesn't exist yet, start with empty array
      submissions = [];
    }

    // Add new submission
    submissions.push(data);

    // Write updated submissions back to file
    await fs.writeFile(
      filePath,
      JSON.stringify(submissions, null, 2),
      'utf-8'
    );

    return NextResponse.json(
      { message: 'Form submitted successfully', data },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing form submission:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
