# API de Treidad Wiki

API REST de contenido para la wiki de **Treidad**. Sirve reinos, personajes, magia
y notas; ofrece lectura pública del contenido y escritura protegida con autenticación
mediante JWT.

## Stack

- **Node.js** y **Express 5**
- **Supabase** (PostgreSQL) como base de datos
- **JWT** y **bcryptjs** para autenticación

## Requisitos previos

- Node.js 20 o superior (compatibilidad con `@supabase/supabase-js` v2 y Express 5)
- Un proyecto en Supabase con las tablas `notes` y `users`
- npm

## Instalación

```bash
git clone <repositorio>
cd api-treidad-wiki
npm install
```

## Variables de entorno

El proyecto carga diferentes archivos de entorno según `NODE_ENV` (ver `config/env.js`):

- `NODE_ENV=development` → carga `.env.development.local`
- `NODE_ENV=production` → carga `.env.production.local`

Crea el archivo correspondiente y define las siguientes variables:

| Variable              | Descripción                                    |
| --------------------- | ---------------------------------------------- |
| `PORT`                | Puerto donde escucha el servidor               |
| `NODE_ENV`            | `development` o `production`                   |
| `SUPABASE_URL`        | URL del proyecto de Supabase                   |
| `SUPABASE_SECRET_KEY` | Service role key (ignora las políticas de RLS) |
| `JWT_SECRET`          | Secreto para firmar los tokens JWT             |
| `JWT_EXPIRES_IN`      | Duración del token (ej. `7d`)                  |

## Scripts

| Comando            | Descripción                                        |
| ------------------ | -------------------------------------------------- |
| `npm run dev`      | Ejecuta la API en desarrollo con `--watch`         |
| `npm start`        | Ejecuta la API en producción                       |
| `npm run lint`     | Ejecuta ESLint                                     |
| `npm run lint:fix` | Ejecuta ESLint y corrige automáticamente           |
| `npm run format`   | Formatea el código con Prettier                    |

## Endpoints

Base: `/api/v1`

### Públicos

| Método | Ruta                                    | Descripción                            |
| ------ | --------------------------------------- | -------------------------------------- |
| GET    | `/notes`                                | Obtiene todas las notas                |
| GET    | `/notes/asociated/:note_slug`           | Obtiene notas asociadas por slug       |
| GET    | `/notes/note/:noteId`                   | Obtiene una nota por su ID             |
| GET    | `/kingdoms`                             | Obtiene todos los reinos               |
| GET    | `/kingdoms/:kingdom_slug/:recourse`     | Obtiene recursos de un reino           |
| GET    | `/characters`                           | Obtiene los personajes                 |
| GET    | `/magic`                                | Obtiene la magia                       |
| POST   | `/users/login`                          | Inicia sesión y devuelve un token JWT  |

### Protegidos (requieren token)

| Método | Ruta                    | Descripción               |
| ------ | ----------------------- | ------------------------- |
| GET    | `/users`                | Obtiene los usuarios      |
| POST   | `/users/`               | Registra un nuevo usuario |
| POST   | `/notes/note`           | Crea una nota             |
| PUT    | `/notes/note/:noteId`   | Actualiza una nota        |
| DELETE | `/notes/note/:noteId`   | Elimina una nota          |

## Autenticación

1. Registra un usuario en `POST /users/` o inicia sesión en `POST /users/login`.
2. La respuesta incluye un `token` JWT.
3. Envía el token en la cabecera de las peticiones protegidas:

```
Authorization: Bearer <token>
```

## Estructura del proyecto

```
.
├── config/          # Configuración y carga de variables de entorno
├── controllers/     # Lógica de los endpoints
├── database/        # Cliente de Supabase
├── middleware/      # Middlewares (auth, error, cors)
└── routes/          # Definición de rutas
```
