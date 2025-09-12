# Project Triangulate - Local Setup Instructions

## Node.js Compatibility Fix

This project uses ES modules with `import.meta.dirname` which isn't available in Node.js 18. Here's how to fix it:

### Step 1: Replace vite.config.ts
```bash
cp vite.config.local.ts vite.config.ts
```

### Step 2: Replace server/vite.ts  
```bash
cp server-vite-local.ts server/vite.ts
```

### Step 3: Install and Run
```bash
npm install
npm run dev
```

### Step 4: Access Dashboard
Open `http://localhost:5000` in your browser

## What These Files Fix

Both files replace `import.meta.dirname` with Node.js-compatible:
```typescript
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
```

## Features Working Locally

✅ Professional NCB Intelligence Dashboard  
✅ Interactive search interface with demo data  
✅ Animated analysis progression (3-second simulation)  
✅ Three-column intelligence results layout  
✅ Network visualization modal with threat connections  
✅ NIDAAN database critical matches  
✅ All UI interactions and animations  
✅ Production-ready (no debug panels)

## Node.js Compatibility

Works with Node.js 16+ and handles ESM imports correctly across different versions.