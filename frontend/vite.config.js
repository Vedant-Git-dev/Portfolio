import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fetchPinnedRepos } from './api/pinned-repos.js';

function githubPinnedDevPlugin() {
  return {
    name: 'github-pinned-dev',
    configureServer(server) {
      server.middlewares.use('/api/pinned-repos', async (_req, res) => {
        try {
          const data = await fetchPinnedRepos('Vedant-Git-dev');
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(data));
        } catch (err) {
          res.statusCode = 502;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: err.message }));
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), githubPinnedDevPlugin()],
});
