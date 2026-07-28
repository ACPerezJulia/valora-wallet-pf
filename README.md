# Valora Wallet - Proyecto Final

Este es el repositorio para el Proyecto Final **Valora Wallet**.

## Tecnologías
*(Detallar las tecnologías del proyecto aquí)*

## Instalación y Configuración
*(Detallar los pasos para instalar y ejecutar el proyecto)*

## Setup local

El proyecto es un monorepo con `backend/` (Express + TypeScript) y `frontend/` (React + Vite + TypeScript), cada uno con sus propias dependencias y su propio `.env` (no hay un `.env` único en la raíz).

### Clonar el repo

```bash
git clone https://github.com/ACPerezJulia/valora-wallet-pf.git
cd valora-wallet-pf
```

### Backend

```bash
cd backend
npm install
cp ../.env.example .env
# completar backend/.env con tus propias credenciales (DATABASE_URL, JWT_SECRET, AWS, GEMINI_API_KEY, etc.)
npm run dev
```

Scripts disponibles: `npm run dev` (desarrollo con recarga), `npm run build` (compila a `dist/`), `npm start` (corre el build) y `npm test` (Vitest).

### Frontend

```bash
cd frontend
npm install
# crear frontend/.env con la variable VITE_API_URL (ver .env.example en la raíz)
npm run dev
```

Scripts disponibles: `npm run dev` (servidor de desarrollo de Vite) y `npm run build` (build de producción).

> `backend/src/config/env.ts` (via `dotenv/config`) y Vite leen el `.env` desde el directorio en el que corren el proceso — `backend/` y `frontend/` respectivamente — no desde la raíz del repo. Cada `.env` está en `.gitignore`, así que las credenciales de cada uno no se suben a git.

## Known issues

### `npm audit` en `frontend/`: 2 vulnerabilidades altas en `react-router-dom` (GHSA-qwww-vcr4-c8h2)

`npm audit` reporta 2 vulnerabilidades altas para `react-router-dom@7.18.1` (rango afectado: 7.12.0–8.2.x), un CSRF bypass en modo RSC ("RSC Mode CSRF Bypass Allows Action Execution Before 400 Response").

**Evaluación (2026-07-28):**
- El advisory aclara explícitamente: *"This only affects your application if you are using the unstable RSC APIs."* Este proyecto usa Vite + `BrowserRouter` sin RSC, así que no aplica.
- La versión que realmente soluciona el bug es `8.3.0`, que todavía no está publicada en npm (el `latest` actual sigue siendo `7.18.1`).
- `npm audit fix --force` sugiere instalar `7.11.0`, pero eso no es un fix hacia adelante: es un downgrade de 7 versiones menores por debajo del piso del rango vulnerable (7.12.0), sin beneficio de seguridad real dado que no usamos RSC.

**Decisión:** se mantiene `react-router-dom@7.18.1`. Revisar de nuevo cuando `8.3.0+` esté publicado en npm.
