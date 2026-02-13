import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';

// This is an Edge API Route
export const runtime = 'edge';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { path, tag, secret } = body;
    
    // Verify secret to prevent unauthorized revalidation
    if (secret !== process.env.REVALIDATION_SECRET) {
      return NextResponse.json(
        { message: 'Invalid secret' },
        { status: 401 }
      );
    }
    
    // Revalidate by path
    if (path) {
      revalidatePath(path);
      console.log(`Revalidated path: ${path}`);
    }
    
    // Revalidate by tag
    if (tag) {
      // In Next.js 16+, revalidateTag may require additional parameters
      // Using type assertion to handle API changes
      (revalidateTag as any)(tag);
      console.log(`Revalidated tag: ${tag}`);
    }
    
    return NextResponse.json({
      message: 'Revalidation successful',
      revalidated: {
        path: path || null,
        tag: tag || null,
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Revalidation error:', error);
    return NextResponse.json(
      { 
        message: 'Error during revalidation',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

// GET endpoint to test the revalidation API
export async function GET() {
  return NextResponse.json({
    message: 'Revalidation API is working',
    usage: {
      method: 'POST',
      body: {
        secret: 'your-secret-key',
        path: '/path-to-revalidate', // optional
        tag: 'tag-to-revalidate',   // optional
      },
    },
    timestamp: new Date().toISOString(),
  });
}