import { WebSocketServer, WebSocket } from 'ws';

export default function setupWs(wss: WebSocketServer) {
  wss.on('connection', (ws: WebSocket) => {
    console.log('WebSocket client connected');
    ws.send('Hello from WebSocket server!');

    ws.on('message', (message) => {
      console.log('Received:', message.toString());
      ws.send('Echo: ' + message.toString());
    });
  });
}