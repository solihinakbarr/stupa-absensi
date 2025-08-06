// lib/supabase.js
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ztftcyyeggijuxmjwxrr.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp0ZnRjeXllZ2dpanV4bWp3eHJyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ0MDk4OTEsImV4cCI6MjA2OTk4NTg5MX0.CphuiKqt74-PtXMt42hmHXoqiB4lBpLiRu7FKrayc88'
export const supabase = createClient(supabaseUrl, supabaseKey)
