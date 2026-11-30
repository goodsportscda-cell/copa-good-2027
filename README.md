# 2da Copa Good de Verano 2027 — Good Sports Pádel (Carmen de Areco)

Mini-App Web móvil (PWA) en tiempo real construida con **React + Vite + Tailwind CSS + Firebase** y lista para desplegar en **Vercel**.

## Características principales
- **En Vivo:** Selector horizontal de fechas y `Posiciones Zonas`, marcador global automático sobre 9 categorías, barra de progreso hacia 5 puntos (`SERIE DEFINIDA`) y detalle de las 9 categorías por cruce.
- **Equipos:** Buscador instantáneo por equipo o jugador, grilla de 12 equipos, modal con logo/capitán/sponsor, Lista de Buena Fe por categoría y galería de fotos.
- **Reglamento:** Fechas clave destacadas y acordeones desplegables con el reglamento oficial.
- **Cantina:** Menú del predio y acceso directo a Google Maps para **Good Sports Pádel (Carmen de Areco)**.
- **Modo Organizador (PIN por defecto: `2027`):** Edición en vivo de puntos, sets, canchas, horarios, parejas, logos, listas de buena fe (individual o en bloque), galería de fotos (con compresión WebP en navegador), más **Exportar / Importar Respaldo JSON**.

## Configuración de Firebase (Plan Gratuito Spark)
1. Creá un proyecto en [console.firebase.google.com](https://console.firebase.google.com/).
2. Activá **Firestore Database** y **Firebase Storage**.
3. Copiá tus credenciales web (`apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`) y pegalas en `src/firebase.js`.

## Desarrollo local
```bash
npm install
npm run dev
```

## Despliegue en Vercel
1. Subí esta carpeta a un repositorio de GitHub.
2. Importá el repositorio en [vercel.com](https://vercel.com) (Framework Preset: **Vite**).
3. Hacé clic en **Deploy**.
