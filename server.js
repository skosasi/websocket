const WebSocket = require('ws');
const dotenv = require('dotenv');

dotenv.config();

const port = process.env.PORT || 8080;

const wss = new WebSocket.Server({ port });

wss.on('connection', (ws) => {
  console.log('New connection established');
  ws.on('message', (message) => {
    const msgStr = message.toString();
    console.log('Received:', msgStr);
    console.log('Sending:', msgStr);
    ws.send(message);
  });
});

console.log(`WebSocket server listening on port ${port}`);