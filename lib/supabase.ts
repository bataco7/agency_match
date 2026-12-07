import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

console.log(
  "NEXT_PUBLIC_SUPABASE_URL raw:",
  process.env.NEXT_PUBLIC_SUPABASE_URL
);

console.log(
  "SUPABASE_SERVICE_ROLE_KEY raw:",
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

if (!supabaseUrl) {
  throw new Error("NEXT_PUBLIC_SUPABASE_URL is missing");
}

if (!serviceRoleKey) {
  throw new Error("SUPABASE_SERVICE_ROLE_KEY is missing");
}

export const supabase = createClient(
  supabaseUrl,
  serviceRoleKey
);