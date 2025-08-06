// lib/supabase.js
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://yourlink.supabase.co'
const supabaseKey = 'YOUR_TOKEN'
export const supabase = createClient(supabaseUrl, supabaseKey)
