import { createClient } from '@supabase/supabase-js';

import * as fs from 'fs';
import * as path from 'path';

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://qwsrrxhgnlcajrpdkrda.supabase.co';

const envPath = path.join(__dirname, '../admin/.env.local');
let serviceRoleKey = '';
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  const match = envContent.match(/SUPABASE_SERVICE_ROLE_KEY=(.+)/);
  if (match) {
    serviceRoleKey = match[1].trim();
  }
}

const supabaseAdmin = createClient(SUPABASE_URL, serviceRoleKey);

async function checkNotifications() {
  console.log('Checking recent matches...');
  const { data: matches, error: matchErr } = await supabaseAdmin
    .from('matches')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(5);
    
  console.table(matches);

  console.log('\nChecking recent notifications...');
  const { data: notifs, error: notifErr } = await supabaseAdmin
    .from('notifications')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(5);

  console.table(notifs);
}

checkNotifications();
