import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://yymdkwiciekdnjmmxweu.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_6rnr56D52ZCWF35ZM-Qi0g_63yxk5ly'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
