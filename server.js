// server.js
// simple HTTP server bawaan Node, route /hello?id=<id>

const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {
  // gunakan URL API untuk parsing
  const parsed = new URL(req.url, `http://${req.headers.host || 'localhost:3000'}`);
  if (parsed.pathname === '/hello' && req.method === 'GET') {
    const id = parsed.searchParams.get('id');
    if (!id) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'missing id' }));
      return;
    }
    const payload = {
      id,
      message: 'Hello from Node.js!',
      timestamp: new Date().toISOString()
    };
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(payload));
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not Found' }));
  }
});

server.listen(PORT, () => {
  console.log(`Server ngentod di http://localhost:${PORT}`);
});
