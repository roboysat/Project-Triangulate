# Project Triangulate - Local Setup Instructions

## Quick Fix for Local Development

If you encounter the vite config error, replace your `vite.config.ts` with the content from `vite.config.local.ts`:

```bash
# Copy the local-compatible config
cp vite.config.local.ts vite.config.ts
```

Or manually replace the content of `vite.config.ts` with:

```typescript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { fileURLToPath } from 'url';

// More robust way to get current directory for ESM that works across Node.js versions
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "client", "src"),
      "@shared": path.resolve(__dirname, "shared"),
      "@assets": path.resolve(__dirname, "attached_assets"),
    },
  },
  root: path.resolve(__dirname, "client"),
  build: {
    outDir: path.resolve(__dirname, "dist/public"),
    emptyOutDir: true,
  },
  server: {
    host: "0.0.0.0",
    port: 5000,
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
});
```

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser to `http://localhost:5000`

## Features Working Locally

✅ Professional NCB Intelligence Dashboard  
✅ Interactive search interface with demo data  
✅ Animated analysis progression  
✅ Three-column intelligence results layout  
✅ Network visualization modal  
✅ NIDAAN database alerts  
✅ All UI interactions and animations  

## Node.js Compatibility

This configuration works with Node.js 16+ and handles ESM imports correctly across different versions.