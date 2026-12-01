
import { createClient } from '@supabase/supabase-js';

// Datos de conexion desde .env.local
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseKey = process.env.REACT_APP_SUPABASE_PUBLISHABLE_KEY;

// Crear cliente de Supabase
export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);
