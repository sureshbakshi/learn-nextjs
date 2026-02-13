// Serverless (Node.js) Runtime API Route Example
// This is the default runtime, so no need to specify it
// export const runtime = 'nodejs'; // This is the default

import { NextRequest, NextResponse } from 'next/server';

// Simulate a database or external service call
const simulateDBQuery = async (query: string): Promise<any> => {
  // In a real app, this would be a database query
  await new Promise(resolve => setTimeout(resolve, 100));
  
  return {
    query,
    results: [
      { id: 1, name: 'John Doe', email: 'john@example.com' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
    ],
    timestamp: new Date().toISOString(),
  };
};

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q') || 'default';
  
  try {
    // This can use full Node.js APIs
    const data = await simulateDBQuery(query);
    
    const response = {
      message: 'Data fetched successfully from serverless function',
      data,
      runtime: 'nodejs',
      features: {
        fullNodeJSAPIs: true,
        fileSystemAccess: true,
        databaseConnections: true,
        longerExecutionTime: true,
      },
      environment: {
        nodeVersion: process.version,
        platform: process.platform,
        memoryUsage: process.memoryUsage(),
      },
    };
    
    return NextResponse.json(response, {
      status: 200,
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
        'X-Runtime': 'nodejs',
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: 'Database query failed',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Example: File processing or complex computation
    // In edge runtime, this would be limited or impossible
    const result = {
      received: body,
      processed: {
        ...body,
        processedAt: new Date().toISOString(),
        serverInfo: {
          nodeVersion: process.version,
          platform: process.platform,
          pid: process.pid,
        },
      },
    };
    
    // Simulate some heavy processing
    await new Promise(resolve => setTimeout(resolve, 200));
    
    return NextResponse.json(result, {
      status: 201,
      headers: {
        'X-Runtime': 'nodejs',
        'X-Processing-Time': '200ms',
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: 'Processing failed',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 400 }
    );
  }
}

// Example of using Node.js specific APIs
export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  
  if (!id) {
    return NextResponse.json(
      { error: 'ID parameter is required' },
      { status: 400 }
    );
  }
  
  // Example: File system operations (not available in edge runtime)
  const fs = await import('fs/promises');
  const path = await import('path');
  
  try {
    // This is just an example - in a real app you'd delete from a database
    const logPath = path.join(process.cwd(), 'logs', 'deletions.log');
    const logEntry = `Deleted item ${id} at ${new Date().toISOString()}\n`;
    
    // Ensure logs directory exists
    await fs.mkdir(path.dirname(logPath), { recursive: true });
    await fs.appendFile(logPath, logEntry);
    
    return NextResponse.json({
      message: `Item ${id} deleted successfully`,
      logged: true,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: 'Deletion failed',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}