//console.log("Node.js is working in VS Code!");
const http = require('http');

const server = http.createServer((req, res) => {
  res.end('Hello from my server boi!');
});

server.listen(3000);
console.log('Server running on http://localhost:3000');