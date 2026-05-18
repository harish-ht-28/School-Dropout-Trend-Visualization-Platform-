import { NextResponse } from 'next/server';
import { getDiagnostics } from '@/lib/dataTransform';

export async function GET() {
  try {
    const diagnostics = await getDiagnostics();
    return NextResponse.json(diagnostics);
  } catch (error) {
    return NextResponse.json(
      { error: 'Error reading file', details: String(error) },
      { status: 500 }
    );
  }
}
