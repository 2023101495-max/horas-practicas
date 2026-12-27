import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
  {
    // La sesión se guarda en el dispositivo y se renueva sola
    auth: { persistSession: true, autoRefreshToken: true },
  },
)
