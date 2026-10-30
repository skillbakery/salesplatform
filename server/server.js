import http from 'node:http';
import { env } from './config/env.js';

// A bare Node HTTP server: one callback receives every request.
const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/health') {
    const body = {
      status: 'ok',
      environment: env.appEnv,
      uptimeSeconds: Math.round(process.uptime()),
    };
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(body));
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ message: `No route for ${req.method} ${req.url}` }));
});

server.listen(env.port, () => {
  console.log(`API listening on http://localhost:${env.port} (${env.appEnv})`);
});
