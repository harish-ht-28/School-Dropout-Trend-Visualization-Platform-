import { NextResponse } from 'next/server';
import { readDropoutData } from '@/lib/dataTransform';

export async function GET() {
  try {
    const jsonData = await readDropoutData();
    return NextResponse.json(jsonData);
  } catch (error) {
    console.error('Error reading Excel file:', error);
    return NextResponse.json(
      { error: 'Failed to read data file', details: String(error) },
      { status: 500 }
    );
  }
}
