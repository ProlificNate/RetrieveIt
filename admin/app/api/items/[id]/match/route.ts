import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { runMatchingForItem } from '@/lib/matching';

const MATCH_SECRET = process.env.MATCH_SECRET;

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, x-match-secret, Authorization',
};

// Handle CORS preflight
export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    // Allow either Clerk admin auth OR a shared secret header (for mobile app post-submit triggers)
    const matchSecret = req.headers.get('x-match-secret');
    const isSecretAuth = MATCH_SECRET && matchSecret === MATCH_SECRET;

    if (!isSecretAuth) {
      const { userId } = await auth();
      if (!userId) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: CORS_HEADERS });
      }
    }

    const id = params.id;
    console.log(`[MatchRoute] Triggered for item: ${id}`);
    const result = await runMatchingForItem(id);

    if (result.success) {
      return NextResponse.json({ 
        success: true, 
        message: `Matching complete. Found ${result.matchesFound} new matches. (${result.existingMatches || 0} already existed).` 
      }, { headers: CORS_HEADERS });
    } else {
      return NextResponse.json({ error: result.error }, { status: 500, headers: CORS_HEADERS });
    }
  } catch (err: any) {
    console.error('[ManualMatch] Error:', err);
    return NextResponse.json({ error: err.message }, { status: 500, headers: CORS_HEADERS });
  }
}

