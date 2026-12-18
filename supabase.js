import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://zcwgjlpgehmtbjhipjon.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_P8lMlWFEAY51wl2vn_dWsQ_GKUL6VoO';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
