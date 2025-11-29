import OpenAI from 'openai';
import { createClient } from "@supabase/supabase-js";

/** OpenAI config */
const openAiKey = import.meta.env.VITE_OPENAI_API_KEY;
if (!openAiKey) throw new Error("Missing VITE_OPENAI_API_KEY");
export const openai = new OpenAI({ apiKey: openAiKey, dangerouslyAllowBrowser: true });

/** Supabase config */
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_API_KEY;
if (!supabaseUrl || !supabaseKey) throw new Error("Missing Supabase env vars");
export const supabase = createClient(supabaseUrl, supabaseKey);