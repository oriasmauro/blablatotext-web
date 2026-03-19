# blablatotext — web

Frontend React para [blablatotext](https://github.com/oriasmauro/blablatotext): transcripción y resumen automático de audio en español.

## Stack

| Herramienta | Versión | Rol |
|---|---|---|
| React | 18 | UI framework |
| TypeScript | 5.7 | Tipos estáticos |
| Vite | 6 | Build tool |
| Tailwind CSS | 4 | Estilos |
| shadcn/ui | latest | Componentes base |
| lucide-react | latest | Iconos |

## Prerequisitos

- Node.js 20+
- npm / pnpm / bun
- [blablatotext API](https://github.com/oriasmauro/blablatotext) corriendo (local o en AWS)

## Setup local

```bash
# 1. Clonar el repo
git clone https://github.com/oriasmauro/blablatotext-web.git
cd blablatotext-web

# 2. Instalar dependencias
npm install

# 3. Configurar la URL de la API
cp .env.example .env
# Editar .env y setear VITE_API_URL

# 4. Iniciar en modo desarrollo
npm run dev
# → http://localhost:5173
```

### Variable de entorno

| Variable | Default | Descripción |
|---|---|---|
| `VITE_API_URL` | `http://localhost:8000` | URL base de la API REST |

Para la API local: `VITE_API_URL=http://localhost:8000`
Para ECS Fargate: `VITE_API_URL=http://<ip-publica>:8000`

## Scripts

```bash
npm run dev      # Servidor de desarrollo con HMR
npm run build    # Build de producción (dist/)
npm run preview  # Preview del build
npm run lint     # Type-check con TypeScript
```

## Estructura

```
src/
├── types/
│   └── api.ts            # Tipos de la API (ProcessResponse, etc.)
├── lib/
│   ├── api.ts            # Cliente fetch para la API REST
│   └── utils.ts          # cn(), formatBytes(), formatDuration()
├── hooks/
│   ├── useTheme.ts       # Dark mode con localStorage
│   ├── useAudioRecorder.ts  # MediaRecorder API
│   └── useProcessAudio.ts   # Estado del procesamiento
└── components/
    ├── ui/               # Componentes base (Button, Card, Badge)
    ├── Header.tsx        # Logo + dark mode toggle
    ├── Footer.tsx        # Link a GitHub
    ├── ThemeToggle.tsx   # Botón sol/luna
    ├── AudioInput.tsx    # Tabs upload/record
    ├── AudioUploader.tsx # Drag & drop + file picker
    ├── AudioRecorder.tsx # Grabación con MediaRecorder
    ├── ResultCard.tsx    # Card de resultado con copy + download
    └── ProcessingState.tsx  # Loading y error states
```

## Deploy en Vercel

### Primera vez (desde la CLI)

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy con preview
vercel

# Deploy a producción
vercel --prod
```

### Desde el dashboard de Vercel

1. Importar el repo desde [vercel.com/new](https://vercel.com/new)
2. Framework: **Vite** (se detecta automáticamente)
3. Agregar variable de entorno:
   - `VITE_API_URL` = `http://<ip-publica>:8000`
4. Deploy

### CORS

Si la API corre en un dominio distinto al frontend, asegurate de que el backend tenga CORS configurado correctamente. La API ya incluye `CORSMiddleware` con `allow_origins=["*"]`.

Para producción, restringir a tu dominio de Vercel:
```bash
# En .env del backend
BLABLATOTEXT_CORS_ORIGINS=https://blablatotext.vercel.app
```

## Features

- **Upload de audio** — Drag & drop + selector de archivo (.wav, .mp3, .flac, .mp4)
- **Grabación** — Micrófono del navegador via MediaRecorder API con timer y visualización
- **Procesamiento** — Llamada a `POST /process` con feedback de estado ("Transcribiendo...", "Resumiendo...")
- **Resultados** — Cards separadas para transcripción y resumen con copy al clipboard y descarga .txt
- **Dark mode** — Toggle con preferencia persistida en localStorage
- **Mobile-first** — Layout responsive, funciona en celular
