
const SUPABASE_URL = "https://zgtbyeyywrljbhtmtxfm.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_yCyCJT8Mf5TlLx6NMLQicw_CzKTGTQ9";

window.tabibiSupabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY,
    {
        auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true,
            storage: window.localStorage
        }
    }
);
