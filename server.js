const WebSocket = require('ws');
const http = require('http');
const dotenv = require('dotenv');

dotenv.config();

const port = process.env.PORT || 8080;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('hello world');
});

const wss = new WebSocket.Server({ server });

wss.on('connection', (ws) => {
  console.log('New connection established');
  ws.on('message', (message) => {
    const msgStr = message.toString();
    console.log('Received:', msgStr);
    console.log('Sending:', msgStr);
    ws.send(message);
  });
});

server.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});