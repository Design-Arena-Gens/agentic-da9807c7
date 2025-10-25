import { NextRequest, NextResponse } from 'next/server';
import { storage } from '@/lib/storage';

export async function GET() {
  const config = storage.getConfig();
  return NextResponse.json({ keywords: config.keywords });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { text, category } = body;

  if (!text || !category) {
    return NextResponse.json(
      { success: false, message: 'Text and category are required' },
      { status: 400 }
    );
  }

  const newKeyword = storage.addKeyword({ text, category });
  return NextResponse.json({ success: true, keyword: newKeyword });
}

export async function PUT(request: NextRequest) {
  const body = await request.json();
  const { id, ...updates } = body;

  if (!id) {
    return NextResponse.json(
      { success: false, message: 'Keyword ID is required' },
      { status: 400 }
    );
  }

  const updatedKeyword = storage.updateKeyword(id, updates);

  if (!updatedKeyword) {
    return NextResponse.json(
      { success: false, message: 'Keyword not found' },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, keyword: updatedKeyword });
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json(
      { success: false, message: 'Keyword ID is required' },
      { status: 400 }
    );
  }

  const deleted = storage.deleteKeyword(id);

  if (!deleted) {
    return NextResponse.json(
      { success: false, message: 'Keyword not found' },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true });
}
