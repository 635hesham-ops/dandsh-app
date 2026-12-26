const SUPABASE_URL = 'ضع_رابط_المشروع_هنا';
const SUPABASE_ANON_KEY = 'ضع_publishable_key_هنا';

const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

module.exports = supabase;
