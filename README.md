# Valora Wallet - Proyecto Final

Este es el repositorio para el Proyecto Final **Valora Wallet**.

## Tecnologías
*(Detallar las tecnologías del proyecto aquí)*

## Instalación y Configuración
*(Detallar los pasos para instalar y ejecutar el proyecto)*

## Setup local

El proyecto es un monorepo con `backend/` (Express + TypeScript) y `frontend/` (React + Vite + TypeScript), cada uno con sus propias dependencias.

### Variables de entorno

Copiar el archivo de ejemplo y completar los valores reales (no versionar el `.env`):

```bash
cp .env.example .env
```

### Backend

```bash
cd backend
npm install
npm run dev
```

Scripts disponibles: `npm run dev` (desarrollo con recarga), `npm run build` (compila a `dist/`), `npm start` (corre el build) y `npm test` (Vitest).

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Scripts disponibles: `npm run dev` (servidor de desarrollo de Vite) y `npm run build` (build de producción).
