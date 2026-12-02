//console.log("Node.js is working in VS Code!");
const http = require('http');
const fs=require('fs');
const {WebSocketServer}=require('ws');
const server = http.createServer((req, res) => {
  //res.end('Hello from my server boi!');
  const page =fs.readFileSync('index.html');
  res.setHeader('Content-Type','text/html');
  res.end(page)
});

const wss=new WebSocketServer({server});

wss.on('connection',(ws)=>{console.log('Someone connected!');

  ws.on('message',(msg)=>{
    console.log('Received: ',msg.toString());

    setTimeout(()=>{
    ws.send('Server got: ' + msg.toString());
    },2000);
  });
})
server.listen(3000);
console.log('Server running on http://localhost:3000');