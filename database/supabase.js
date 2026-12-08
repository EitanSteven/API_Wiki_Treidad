import { createClient } from '@supabase/supabase-js'
import { SUPABASE_URL, SUPABASE_SECRET_KEY } from '../config/env.js'

if (!SUPABASE_URL || !SUPABASE_SECRET_KEY) {
  throw new Error(
    'Please define SUPABASE_URL and SUPABASE_SECRET_KEY inside .env.<development / production>.local',
  )
}

// Al usar la secret key, este cliente ignora las políticas de RLS

export const supabase = createClient(SUPABASE_URL, SUPABASE_SECRET_KEY)
