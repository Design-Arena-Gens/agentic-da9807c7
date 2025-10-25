import { NextRequest, NextResponse } from 'next/server';
import { ReportGenerator } from '@/lib/reportGenerator';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type } = body;

    const reportGenerator = new ReportGenerator();
    let report;

    if (type === 'daily') {
      report = await reportGenerator.generateDailyReport();
    } else if (type === 'weekly') {
      report = await reportGenerator.generateWeeklyReport();
    } else {
      return NextResponse.json(
        { success: false, message: 'Invalid report type' },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `${type} report generated and sent`,
      report,
    });
  } catch (error) {
    console.error('Report generation error:', error);
    return NextResponse.json(
      { success: false, message: 'Report generation failed' },
      { status: 500 }
    );
  }
}
