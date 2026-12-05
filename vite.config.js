import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Polling avoids EBUSY watcher crashes on some Windows setups.
  server: { watch: { usePolling: true, interval: 300 } },
});
