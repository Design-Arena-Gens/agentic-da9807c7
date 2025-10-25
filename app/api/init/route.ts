import { NextResponse } from 'next/server';
import { getScheduler } from '@/lib/scheduler';

export async function GET() {
  try {
    // Start the scheduler when the app initializes
    const scheduler = getScheduler();
    scheduler.startScheduler();

    return NextResponse.json({
      success: true,
      message: 'Risk monitoring agent initialized',
    });
  } catch (error) {
    console.error('Initialization error:', error);
    return NextResponse.json(
      { success: false, message: 'Initialization failed' },
      { status: 500 }
    );
  }
}
