import { NextRequest, NextResponse } from 'next/server';
import { storage } from '@/lib/storage';
import { getScheduler } from '@/lib/scheduler';

export async function GET() {
  const config = storage.getConfig();
  return NextResponse.json(config);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const updatedConfig = storage.updateConfig(body);

  // Restart scheduler with new configuration
  const scheduler = getScheduler();
  scheduler.startScheduler();

  return NextResponse.json(updatedConfig);
}
