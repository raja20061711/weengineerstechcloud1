// Ambient types for @supabase/supabase-js to ensure resilient compilation
declare module '@supabase/supabase-js' {
  export interface SupabaseClient {
    auth: any;
    from: (table: string) => any;
    storage: any;
    channel: (name: string) => any;
  }
  export function createClient(supabaseUrl: string, supabaseKey: string, options?: any): SupabaseClient;
}

