import type { Database } from "../types/database.types.ts";
import { createClient } from "@supabase/supabase-js"
 
const url = process.env.SUPABASE_URL;
const secretKey = process.env.SUPABASE_SECRET_KEY;

if (!url || !secretKey) {
  throw new Error("SUPABASE_URL or SUPABASE_SECRET_KEY is unset");
}

export const supabase = createClient<Database>(url, secretKey);