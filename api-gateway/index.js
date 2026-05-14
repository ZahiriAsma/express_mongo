const express    = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const app = express();

// 3.2 — Logger
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// 3.3 — Auth simulée (uniquement pour /movies)
app.use('/movies', (req, res, next) => {
  if (req.headers['authorization'] !== 'Bearer secret-cloud-cine') {
    return res.status(401).json({ error: 'Non autorisé' });
  }
  next();
});

// 3.1 — Proxy
app.use('/movies', createProxyMiddleware({ target: 'http://localhost:3001', changeOrigin: true,
  pathRewrite: { '^/movies': '/films' } }));

app.use('/view', createProxyMiddleware({ target: 'http://localhost:3002', changeOrigin: true,
  pathRewrite: { '^/view': '/' } }));

app.listen(8000, () => console.log('API Gateway sur :8000'));