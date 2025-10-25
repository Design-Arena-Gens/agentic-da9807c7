import { NextRequest, NextResponse } from 'next/server';
import { storage } from '@/lib/storage';

export async function GET() {
  const config = storage.getConfig();
  return NextResponse.json({ industries: config.industries });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, keywords } = body;

  if (!name || !keywords || !Array.isArray(keywords)) {
    return NextResponse.json(
      { success: false, message: 'Name and keywords array are required' },
      { status: 400 }
    );
  }

  const newIndustry = storage.addIndustry({ name, keywords });
  return NextResponse.json({ success: true, industry: newIndustry });
}

export async function PUT(request: NextRequest) {
  const body = await request.json();
  const { id, ...updates } = body;

  if (!id) {
    return NextResponse.json(
      { success: false, message: 'Industry ID is required' },
      { status: 400 }
    );
  }

  const updatedIndustry = storage.updateIndustry(id, updates);

  if (!updatedIndustry) {
    return NextResponse.json(
      { success: false, message: 'Industry not found' },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, industry: updatedIndustry });
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json(
      { success: false, message: 'Industry ID is required' },
      { status: 400 }
    );
  }

  const deleted = storage.deleteIndustry(id);

  if (!deleted) {
    return NextResponse.json(
      { success: false, message: 'Industry not found' },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true });
}
