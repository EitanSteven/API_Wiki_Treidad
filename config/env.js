import { config } from 'dotenv'

// 2. Define qué archivo `.env` debe cargar dependiendo de la variable `NODE_ENV`.
//    - Si `NODE_ENV` es `"production"`, cargará `.env.production.local`.
//    - Si `NODE_ENV` no está definido, usará `.env.development.local`.
// import.meta.dirname ancla la ruta a la carpeta de ESTE archivo (config/),
// no al directorio desde donde se ejecuta el proceso.
config({
  path: `${import.meta.dirname}/.env.${process.env.NODE_ENV || 'development'}.local`,
})

// 3. Extrae `PORT` y `NODE_ENV` de `process.env`
//    Esto permite que estas variables sean utilizadas en otras partes del código.
export const {
  PORT,
  NODE_ENV,
  SUPABASE_URL,
  SUPABASE_SECRET_KEY,
  JWT_SECRET,
  JWT_EXPIRES_IN,
} = process.env
