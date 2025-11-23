import { createClient } from '@supabase/supabase-js';

// مقادیر دریافتی از کاربر
const supabaseUrl = 'https://vupmgvlqfwsgtmhcmduz.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ1cG1ndmxxZndzZ3RtaGNtZHV6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM3NzI4NjcsImV4cCI6MjA3OTM0ODg2N30.mQhHWaHpMRy7lYfmG8Fpa5rY29xYQVdj9ZVKpIPQ_9M';

export const supabase = createClient(supabaseUrl, supabaseKey);