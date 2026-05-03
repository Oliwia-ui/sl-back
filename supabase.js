const { createClient } = require("@supabase/supabase-js");

// These values come from your .env file
// Never hardcode them directly here
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

module.exports = supabase;