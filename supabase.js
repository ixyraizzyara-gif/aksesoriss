import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://gfqesqfvzbaemensjdhq.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_Ju6RrZMyi-PQMM2DqC66nQ_br-duxVL';

const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

export { supabase };