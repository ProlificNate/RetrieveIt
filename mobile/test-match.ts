import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://qwsrrxhgnlcajrpdkrda.supabase.co';
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_wbVTkevJWCWEnII2nI3ryA_suGgxlQy';

// Need the service role key to bypass RLS, or we can just fetch public items
// Let's read it from admin/.env.local
import * as fs from 'fs';
import * as path from 'path';

const envPath = path.join(__dirname, '../admin/.env.local');
let serviceRoleKey = '';
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  const match = envContent.match(/SUPABASE_SERVICE_ROLE_KEY=(.+)/);
  if (match) {
    serviceRoleKey = match[1].trim();
  }
}

const supabase = createClient(SUPABASE_URL, serviceRoleKey || SUPABASE_ANON_KEY);

async function check() {
  console.log('Fetching recent items...');
  const { data: items, error: itemsError } = await supabase
    .from('items')
    .select('id, title, type, category, is_approved, status')
    .order('created_at', { ascending: false })
    .limit(5);

  if (itemsError) {
    console.error('Error fetching items:', itemsError);
    return;
  }

  console.log('Recent Items:');
  console.table(items);

  if (items.length > 0) {
    const testItemId = items[0].id;
    console.log(`\nRunning RPC find_item_matches for item: ${testItemId} (${items[0].title}, ${items[0].type})`);
    
    const { data: matches, error: rpcError } = await supabase.rpc('find_item_matches', {
      input_item_id: testItemId
    });

    if (rpcError) {
      console.error('RPC Error:', rpcError);
    } else {
      console.log('Matches returned by DB:', matches);
      
      // Let's do a manual comparison against all items to see why it fails
      const oppositeType = items[0].type === 'lost' ? 'found' : 'lost';
      console.log(`\nLooking for items with type: ${oppositeType}`);
      const { data: potentialTargets } = await supabase
        .from('items')
        .select('id, title, type, category, is_approved, status')
        .eq('type', oppositeType);
        
      console.log('Potential targets in DB:');
      console.table(potentialTargets);
    }
  }
}

check();
