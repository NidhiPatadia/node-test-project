const http = require('http');

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello World\n');
});

const port = 10000; // Hardcoded port for Render Web Service
server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});