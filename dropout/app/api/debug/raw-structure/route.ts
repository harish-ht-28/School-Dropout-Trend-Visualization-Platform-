import { NextResponse } from 'next/server';
import * as XLSX from 'xlsx';
import * as fs from 'fs';
import * as path from 'path';

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), 'full_dropout_dataset .xlsx');
    
    if (!fs.existsSync(filePath)) {
      return NextResponse.json({ error: 'File not found' }, { status: 404 });
    }

    const fileBuffer = fs.readFileSync(filePath);
    const workbook = XLSX.read(fileBuffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const rawData = XLSX.utils.sheet_to_json(worksheet) as Record<string, any>[];

    // Get detailed info about the data
    const columns = rawData.length > 0 ? Object.keys(rawData[0]) : [];
    const sampleRows = rawData.slice(0, 15);
    
    // Get unique values for each column
    const uniqueValues: { [key: string]: Set<any> } = {};
    columns.forEach(col => {
      uniqueValues[col] = new Set(rawData.map(row => row[col]).slice(0, 50));
    });

    return NextResponse.json({
      totalRows: rawData.length,
      columns,
      sampleRows: sampleRows.map(row => {
        const formatted: Record<string, any> = {};
        columns.forEach(col => {
          formatted[col] = row[col];
        });
        return formatted;
      }),
      uniqueValuesByColumn: Object.fromEntries(
        Object.entries(uniqueValues).map(([col, values]) => [
          col,
          {
            count: values.size,
            samples: Array.from(values).slice(0, 10)
          }
        ])
      ),
      columnDataTypes: columns.map(col => ({
        column: col,
        sampleValues: rawData.slice(0, 5).map(r => ({ value: r[col], type: typeof r[col] }))
      }))
    });
  } catch (error) {
    return NextResponse.json(
      { error: String(error) },
      { status: 500 }
    );
  }
}
