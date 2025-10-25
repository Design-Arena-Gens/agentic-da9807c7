import { NextResponse } from 'next/server';
import { getScheduler } from '@/lib/scheduler';

export async function POST() {
  try {
    const scheduler = getScheduler();
    const risks = await scheduler.performManualScan();

    return NextResponse.json({
      success: true,
      message: `Scan completed. Found ${risks.length} risks.`,
      risksFound: risks.length,
    });
  } catch (error) {
    console.error('Scan error:', error);
    return NextResponse.json(
      { success: false, message: 'Scan failed' },
      { status: 500 }
    );
  }
}
