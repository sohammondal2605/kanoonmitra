import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  "https://fcewaadjdpnthnccwqvq.supabase.co";

const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZjZXdhYWRqZHBudGhuY2N3cXZxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg2NjEwODUsImV4cCI6MjA5NDIzNzA4NX0.SqpL4GUCfoF6fWQtslm8SFTIzHJ07bCLty1RoBRhxsQ";

export const supabase =
  createClient(
    supabaseUrl,
    supabaseAnonKey
  );