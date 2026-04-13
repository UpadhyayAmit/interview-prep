import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey || supabaseUrl === 'https://dummy.supabase.co') {
  console.error('Missing or invalid Supabase URL/Key in .env.local!');
  process.exit(1);
}

console.log('Testing connection to:', supabaseUrl);

const supabase = createClient(supabaseUrl, supabaseKey);

async function testConnection() {
  try {
    const { data, error } = await supabase.auth.getSession();
    if (error) {
      console.error('❌ Connection failed:', error.message);
    } else {
      console.log('✅ Successfully connected to Supabase Auth!');
    }
    
    // Test Database connection by fetching users if possible, or just checking a table
    const { error: dbError } = await supabase.from('users').select('id').limit(1);
    if (dbError && dbError.code === '42P01') {
      console.log('⚠️ Database connected, but tables are missing. You need to run the SQL schema!');
    } else if (dbError) {
      console.error('❌ Database query failed:', dbError.message);
    } else {
      console.log('✅ Successfully queried the database!');
    }
  } catch (err) {
    console.error('Unexpected error:', err.message);
  }
}

testConnection();
