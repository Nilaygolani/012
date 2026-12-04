import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.warn('[Supabase] Missing SUPABASE_URL or SUPABASE_SECRET_KEY in backend/.env');
}

export const supabase = createClient(supabaseUrl || '', supabaseKey || '', {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false
  }
});

/**
 * Throws a descriptive error if a Supabase query returns an error.
 */
export function assertNoDbError(error, context = 'Database operation') {
  if (error) {
    console.error(`[Supabase] ${context} failed:`, error.message);
    const err = new Error(error.message || `${context} failed`);
    err.status = error.code === '42501' ? 403 : 500;
    throw err;
  }
}
