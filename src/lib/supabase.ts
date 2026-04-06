// src/lib/supabase.ts

import { createClient } from '@supabase/supabase-js'

/**
 * Initialize Supabase Client for Public / Customer access.
 * Inherits configuration from the Admin project but strictly uses
 * Public Anon Keys for client-side security.
 */

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase Environment Variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Optional: Server-side client for protected operations (e.g. Server Actions)
// Note: Requires SERVICE_ROLE_KEY which should only be used in App Router Server Components/Actions.
export const createServerClient = () => {
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (serviceKey) {
    return createClient(supabaseUrl, serviceKey)
  }
  return supabase
}
