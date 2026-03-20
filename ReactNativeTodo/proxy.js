/**
 * Simple HTTP proxy: port 5000 → Expo web dev server (port 19006)
 * Supports HTTP and WebSocket upgrade for HMR.
 */
const http = require('http');
const net = require('net');

const TARGET_PORT = 19006;
const PROXY_PORT = 5000;

const server = http.createServer((req, res) => {
  const options = {
    hostname: '127.0.0.1',
    port: TARGET_PORT,
    path: req.url,
    method: req.method,
    headers: {
      ...req.headers,
      host: `127.0.0.1:${TARGET_PORT}`,
    },
  };

  const proxyReq = http.request(options, (proxyRes) => {
    res.writeHead(proxyRes.statusCode, proxyRes.headers);
    proxyRes.pipe(res, { end: true });
  });

  proxyReq.on('error', (err) => {
    if (!res.headersSent) {
      res.writeHead(502);
      res.end(`Proxy error: ${err.message}`);
    }
  });

  req.pipe(proxyReq, { end: true });
});

// WebSocket proxy for HMR
server.on('upgrade', (req, socket, head) => {
  const conn = net.createConnection({ host: '127.0.0.1', port: TARGET_PORT }, () => {
    conn.write(
      `${req.method} ${req.url} HTTP/1.1\r\n` +
        Object.entries(req.headers)
          .map(([k, v]) => `${k}: ${v}`)
          .join('\r\n') +
        '\r\n\r\n'
    );
    conn.write(head);
    socket.pipe(conn);
    conn.pipe(socket);
  });
  conn.on('error', () => socket.destroy());
  socket.on('error', () => conn.destroy());
});

server.listen(PROXY_PORT, '0.0.0.0', () => {
  console.log(`Proxy listening on port ${PROXY_PORT} → Expo web on ${TARGET_PORT}`);
});
