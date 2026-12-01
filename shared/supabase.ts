import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL || "https://fclzlgizmcrrxuinsttw.supabase.co";
const key =
  import.meta.env.VITE_SUPABASE_ANON_KEY || "sb_publishable_f4lrS0pwxZUexjlvGfBL1w_CBN_V8Pf";

export const supabase = createClient(url, key);
