// supabaseClient.js
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://ivpqbutlvudbsbvbbozj.supabase.co'; // Replace with your Supabase URL
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml2cHFidXRsdnVkYnNidmJib3pqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MjE2NTg3MzIsImV4cCI6MjAzNzIzNDczMn0.aNdxs8MKk1vttBZRccXGmhKtcbkaeTHBtd0C0h-MyIA'; // Replace with your Supabase anon key

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
