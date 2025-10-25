import { NextResponse } from 'next/server';
import { storage } from '@/lib/storage';

export async function GET() {
  const risks = storage.getRisks(50); // Get latest 50 risks

  const stats = {
    total: risks.length,
    critical: risks.filter(r => r.severity === 'critical').length,
    high: risks.filter(r => r.severity === 'high').length,
    medium: risks.filter(r => r.severity === 'medium').length,
    low: risks.filter(r => r.severity === 'low').length,
  };

  return NextResponse.json({ risks, stats });
}
