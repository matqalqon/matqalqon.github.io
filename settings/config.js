// Website settings: the Supabase project behind accounts (docs/ACCOUNTS.md).
// Supabase -> Project Settings -> API Keys: the Project URL and the *publishable* key (sb_publishable_...).
// Both are public by design: row-level security in supabase/schema.sql decides what each user may do.
// Never put a secret (sb_secret_...) or service_role key here.
// Empty values run the website without accounts (locks then come from settings/locks.json).
window.MQ_CONFIG = {
  supabaseUrl: 'https://zjykkrzcqdcxmgnocsfv.supabase.co',
  supabaseAnonKey: 'sb_publishable_dCnctOddHAKkjoAY9UeytQ_z8lHpsWx',
  // Web Push public key for homework notifications on phones (docs/ACCOUNTS.md → Homework). Public by design; the private key stays in Supabase secrets.
  vapidPublicKey: '',
};
