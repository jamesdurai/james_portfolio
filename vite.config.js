import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Local dev/preview middleware for POST /api/contact so the contact form
 * works seamlessly out of the box while keeping `backend/data/store.json` gitignored.
 */
function contactApiPlugin() {
  const attachMiddleware = (middlewares) => {
    middlewares.use('/api/contact', (req, res, next) => {
      if (req.method !== 'POST') {
        res.statusCode = 405;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ error: 'Method not allowed' }));
        return;
      }

      let rawBody = '';
      req.on('data', (chunk) => {
        rawBody += chunk;
        if (rawBody.length > 1e6) {
          req.destroy();
        }
      });

      req.on('end', () => {
        try {
          const payload = JSON.parse(rawBody || '{}');
          const { name, email, message, projectType, budget } = payload;

          if (!name?.trim() || !email?.trim() || !message?.trim()) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(
              JSON.stringify({
                error: 'Please fill in your name, email, and project brief.',
              })
            );
            return;
          }

          const submission = {
            id: `msg_${Date.now().toString(36)}`,
            name: name.trim(),
            email: email.trim(),
            projectType: projectType || 'Interactive Experience',
            budget: budget || '$15k – $30k',
            message: message.trim(),
            receivedAt: new Date().toISOString(),
          };

          const storePath = path.resolve(process.cwd(), 'backend/data/store.json');
          fs.mkdirSync(path.dirname(storePath), { recursive: true });

          let existing = [];
          if (fs.existsSync(storePath)) {
            try {
              existing = JSON.parse(fs.readFileSync(storePath, 'utf8'));
              if (!Array.isArray(existing)) existing = [];
            } catch {
              existing = [];
            }
          }

          existing.push(submission);
          fs.writeFileSync(storePath, JSON.stringify(existing, null, 2), 'utf8');

          res.statusCode = 201;
          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify({
              ok: true,
              id: submission.id,
              receivedAt: submission.receivedAt,
            })
          );
        } catch {
          res.statusCode = 400;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Invalid JSON payload' }));
        }
      });
    });
  };

  return {
    name: 'contact-api-middleware',
    configureServer(server) {
      attachMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      attachMiddleware(server.middlewares);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), contactApiPlugin()],
});
