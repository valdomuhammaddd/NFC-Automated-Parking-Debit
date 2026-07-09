/**
 * MARKIR - Supabase Cloud Client
 * Direct cloud integration with session persistence via AsyncStorage.
 */

import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL =
  process.env.EXPO_PUBLIC_SUPABASE_URL ?? 'https://mlgiraftnwtckhalxagn.supabase.co';

const SUPABASE_ANON_KEY =
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ??
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1sZ2lyYWZ0bnd0Y2toYWx4YWduIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI2NjY3MjYsImV4cCI6MjA5ODI0MjcyNn0.beqp8tJ2xmhJ2gFRHrrKwvYtIqDxtbtIhN5g-qpOmFI';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
