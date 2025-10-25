import { NextRequest, NextResponse } from 'next/server';
import { storage } from '@/lib/storage';

export async function GET() {
  const config = storage.getConfig();
  return NextResponse.json({ sources: config.sources });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, url, enabled } = body;

  if (!name || !url) {
    return NextResponse.json(
      { success: false, message: 'Name and URL are required' },
      { status: 400 }
    );
  }

  const newSource = storage.addSource({
    name,
    url,
    enabled: enabled !== undefined ? enabled : true,
  });

  return NextResponse.json({ success: true, source: newSource });
}

export async function PUT(request: NextRequest) {
  const body = await request.json();
  const { id, ...updates } = body;

  if (!id) {
    return NextResponse.json(
      { success: false, message: 'Source ID is required' },
      { status: 400 }
    );
  }

  const updatedSource = storage.updateSource(id, updates);

  if (!updatedSource) {
    return NextResponse.json(
      { success: false, message: 'Source not found' },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, source: updatedSource });
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json(
      { success: false, message: 'Source ID is required' },
      { status: 400 }
    );
  }

  const deleted = storage.deleteSource(id);

  if (!deleted) {
    return NextResponse.json(
      { success: false, message: 'Source not found' },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true });
}
