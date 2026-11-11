//console.log("Node.js is working in VS Code!");
const http = require('http');
const fs=require('fs');
const server = http.createServer((req, res) => {
  //res.end('Hello from my server boi!');
  const page =fs.readFileSync('index.html');
  res.setHeader('Content-Type','text/html');
  res.end(page);
});

server.listen(3000);
console.log('Server running on http://localhost:3000');