import { createClient } from '@supabase/supabase-js';



const supabaseUrl = 'https://rpzsivtkzcgmgtmizkdd.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJwenNpdnRremNnbWd0bWl6a2RkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYxNTQ2ODMsImV4cCI6MjA5MTczMDY4M30.gpLUtPFs7a4Gu9thLz-Y6kx7UvmAdBRdwd7cht3jEDs';


export const supabase = createClient(supabaseUrl, supabaseKey);