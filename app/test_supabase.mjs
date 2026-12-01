import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
    process.env.SUPABASE_URL || 'https://your-project.supabase.co',
    process.env.SUPABASE_ANON_KEY || ''
);

async function test() {
    console.log('--- Test 1: Anon read users ---');
    const { data: users, error: e1 } = await supabase.from('users').select('*');
    console.log('Users:', users?.length, 'Error:', e1?.message || 'none');
}

test().catch(console.error);
