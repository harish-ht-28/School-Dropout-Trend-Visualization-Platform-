import { NextResponse } from 'next/server';
import { readDropoutData } from '@/lib/dataTransform';

export async function GET() {
  try {
    const data = await readDropoutData();
    
    // Calculate stats
    const total = data.length;
    const dropouts = data.filter((d) => d.dropout === 1).length;
    const retained = data.filter((d) => d.dropout === 0).length;
    const dropoutRate = total > 0 ? ((dropouts / total) * 100).toFixed(1) : 0;

    // District data
    const districtGrouped: { [key: string]: number } = {};
    data.forEach((d) => {
      districtGrouped[d.district] = (districtGrouped[d.district] || 0) + (d.dropout === 1 ? 1 : 0);
    });
    const districtData = Object.entries(districtGrouped)
      .map(([name, dropouts]) => ({ name, dropouts }))
      .sort((a, b) => b.dropouts - a.dropouts);

    // Reason data
    const reasonGrouped: { [key: string]: number } = {};
    data.forEach((d) => {
      if (d.dropout === 1) {
        reasonGrouped[d.reason] = (reasonGrouped[d.reason] || 0) + 1;
      }
    });
    const reasonData = Object.entries(reasonGrouped)
      .map(([name, count]) => ({ name, dropouts: count }))
      .sort((a, b) => b.dropouts - a.dropouts);

    // Gender data
    const genderGrouped: { [key: string]: { dropout: number; retained: number } } = {};
    data.forEach((d) => {
      const gender = d.gender || "Unknown";
      if (!genderGrouped[gender]) {
        genderGrouped[gender] = { dropout: 0, retained: 0 };
      }
      if (d.dropout === 1) {
        genderGrouped[gender].dropout += 1;
      } else {
        genderGrouped[gender].retained += 1;
      }
    });
    const genderData = Object.entries(genderGrouped).map(([name, counts]) => ({
      name,
      ...counts,
    }));

    // Grade data
    const gradeGrouped: { [key: number]: number } = {};
    data.forEach((d) => {
      gradeGrouped[d.grade] = (gradeGrouped[d.grade] || 0) + (d.dropout === 1 ? 1 : 0);
    });
    const gradeData = Object.entries(gradeGrouped)
      .map(([grade, dropouts]) => ({ grade: `Grade ${grade}`, dropouts }))
      .sort((a, b) => parseInt(a.grade.split(" ")[1]) - parseInt(b.grade.split(" ")[1]));

    // Year data
    const yearGrouped: { [key: number]: { dropout: number; retained: number } } = {};
    data.forEach((d) => {
      if (!yearGrouped[d.year]) {
        yearGrouped[d.year] = { dropout: 0, retained: 0 };
      }
      if (d.dropout === 1) {
        yearGrouped[d.year].dropout += 1;
      } else {
        yearGrouped[d.year].retained += 1;
      }
    });
    const yearData = Object.entries(yearGrouped)
      .map(([year, counts]) => ({
        year: parseInt(year),
        ...counts,
      }))
      .sort((a, b) => a.year - b.year);

    // Sample records for verification
    const sampleRecords = data.slice(0, 10);
    const dropoutValueDistribution = {
      ones: data.filter(d => d.dropout === 1).length,
      zeros: data.filter(d => d.dropout === 0).length,
      other: data.filter(d => d.dropout !== 0 && d.dropout !== 1).length,
    };

    return NextResponse.json({
      stats: { total, dropouts, retained, dropoutRate },
      districtData,
      reasonData,
      genderData,
      gradeData,
      yearData,
      dropoutValueDistribution,
      sampleRecords,
      totalRecordsProcessed: data.length,
      debugInfo: {
        uniqueDistricts: Object.keys(districtGrouped).length,
        uniqueReasons: Object.keys(reasonGrouped).length,
        uniqueGenders: Object.keys(genderGrouped).length,
        uniqueGrades: Object.keys(gradeGrouped).length,
        uniqueYears: Object.keys(yearGrouped).length,
      }
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Error processing data', details: String(error) },
      { status: 500 }
    );
  }
}
