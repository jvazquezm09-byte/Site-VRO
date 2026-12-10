import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { manejarApi } from './server/api.js';

// En desarrollo, Vite atiende /api/* con el mismo código que server.js.
const apiAnalitica = {
  name: 'api-analitica',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      manejarApi(req, res).then((manejada) => { if (!manejada) next(); }, next);
    });
  },
};

export default defineConfig({
  plugins: [react(), apiAnalitica],
});
