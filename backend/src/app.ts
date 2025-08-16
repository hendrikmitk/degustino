import express from 'express';
import http from 'http';
import { WebSocketServer } from 'ws';
import dotenv from 'dotenv';
import setupWs from './ws';
import pool from './db';

dotenv.config();

const app = express();
const server = http.createServer(app);
const wss = new WebSocketServer({ server });

setupWs(wss);

app.get('/api', async (_, res) => {
  const result = await pool.query('SELECT NOW()');
  res.json({ time: result.rows[0].now });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Express + WebSocket server running at http://localhost:${PORT}`);
});
