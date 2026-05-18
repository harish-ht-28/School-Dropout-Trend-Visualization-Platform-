import * as XLSX from 'xlsx';
import * as fs from 'fs';
import * as path from 'path';

export async function readDropoutData() {
  try {
    const filePath = path.join(process.cwd(), 'full_dropout_dataset .xlsx');

    if (!fs.existsSync(filePath)) {
      console.error('Excel file not found at:', filePath);
      return [];
    }

    const fileBuffer = fs.readFileSync(filePath);
    const workbook = XLSX.read(fileBuffer, { type: 'buffer' });

    if (workbook.SheetNames.length === 0) {
      console.error('No sheets found in Excel file');
      return [];
    }

    const sheetName = workbook.SheetNames[0];
    console.log(`Reading sheet: ${sheetName}`);

    const worksheet = workbook.Sheets[sheetName];
    const rawData = XLSX.utils.sheet_to_json(worksheet);

    if (rawData.length === 0) {
      console.warn('Excel sheet is empty');
      return [];
    }

    console.log('Total records found:', rawData.length);

    // Transform state-level dropout rate data
    const transformedData = rawData.map((row: any, idx: number) => {
      try {
        return {
          ...row,
          year: row['Year'],
          state: row['State/UT'],
          primaryBoys: parseFloat(row['Primary Boys']) || 0,
          primaryGirls: parseFloat(row['Primary Girls']) || 0,
          primaryTotal: parseFloat(row['Primary Total']) || 0,
          upperBoys: parseFloat(row['Upper Boys']) || 0,
          upperGirls: parseFloat(row['Upper Girls']) || 0,
          upperTotal: parseFloat(row['Upper Total']) || 0,
          secondaryBoys: parseFloat(row['Secondary Boys']) || 0,
          secondaryGirls: parseFloat(row['Secondary Girls']) || 0,
          secondaryTotal: parseFloat(row['Secondary Total']) || 0,
        };
      } catch (error) {
        console.warn(`Error transforming row ${idx}:`, error);
        return null;
      }
    }).filter((row): row is any => row !== null);

    console.log('✓ Successfully transformed', transformedData.length, 'records');
    if (transformedData.length > 0) {
      console.log('Sample record:', transformedData[0]);
      const uniqueStates = [...new Set(transformedData.map(r => r.state))];
      const uniqueYears = [...new Set(transformedData.map(r => r.year))];
      console.log('Unique states:', uniqueStates.length);
      console.log('Unique years:', uniqueYears);
    }

    return transformedData;
  } catch (error) {
    console.error('Error reading Excel file:', error);
    return [];
  }
}

// Helper function for diagnostics
export async function getDiagnostics() {
  try {
    const filePath = path.join(process.cwd(), 'full_dropout_dataset .xlsx');

    if (!fs.existsSync(filePath)) {
      return { error: 'File not found', path: filePath };
    }

    const fileBuffer = fs.readFileSync(filePath);
    const workbook = XLSX.read(fileBuffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const rawData = XLSX.utils.sheet_to_json(worksheet);

    const columns = rawData.length > 0 ? Object.keys(rawData[0] as Record<string, any>) : [];
    const firstRows = rawData.slice(0, 3);
    const uniqueStates = [...new Set(rawData.map((r: any) => r['State/UT']))];
    const uniqueYears = [...new Set(rawData.map((r: any) => r['Year']))];

    return {
      success: true,
      sheetNames: workbook.SheetNames,
      activeSheet: sheetName,
      columns,
      totalRows: rawData.length,
      uniqueStates: uniqueStates.length,
      uniqueYears,
      sampleRows: firstRows,
    };
  } catch (error) {
    return { error: String(error) };
  }
}
