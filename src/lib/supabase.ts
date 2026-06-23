import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  process.env.EXPO_PUBLIC_SUPABASE_URL || "your_supabase_url_here"; // Replace with your Supabase URL

const supabaseAnonKey =
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || "your_supabase_anon_key_here"; // Replace with your Supabase Anon Key

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);
