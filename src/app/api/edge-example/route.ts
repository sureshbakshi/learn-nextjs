// Edge Runtime API Route Example
export const runtime = 'edge';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const name = searchParams.get('name') || 'World';
  
  // Edge runtime has access to limited APIs
  const response = {
    message: `Hello, ${name}! This response is from the Edge Runtime.`,
    timestamp: new Date().toISOString(),
    runtime: 'edge',
    features: {
      fastColdStart: true,
      globalDistribution: true,
      limitedAPIs: true,
    },
    availableAPIs: [
      'fetch',
      'URL',
      'URLSearchParams',
      'crypto',
      'btoa/atob',
      'TextEncoder/TextDecoder',
    ],
    unavailableAPIs: [
      'fs (file system)',
      'path',
      'os',
      'child_process',
      'Most Node.js APIs',
    ],
  };
  
  return new Response(JSON.stringify(response, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
      'X-Edge-Runtime': 'true',
    },
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Example: Simple data processing in edge runtime
    const processed = {
      received: body,
      processed: {
        ...body,
        processedAt: new Date().toISOString(),
        edgeLocation: 'global', // In real deployment, this would be actual edge location
      },
    };
    
    return new Response(JSON.stringify(processed, null, 2), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'X-Edge-Runtime': 'true',
      },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ 
        error: 'Invalid JSON in request body',
        message: error instanceof Error ? error.message : 'Unknown error'
      }),
      {
        status: 400,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
  }
}