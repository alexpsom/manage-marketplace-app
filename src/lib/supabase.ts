import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || 'https://bqemaggadfzwhybwexte.supabase.co';
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJxZW1hZ2dhZGZ6d2h5YndleHRlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM2Mjc2MjAsImV4cCI6MjEwOTIwMzYyMH0.yFqhNowcPsQg8LrjdQy1UaP5Z8zuQYDJ3RiSKZzn15o';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
