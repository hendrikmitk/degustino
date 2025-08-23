import express from 'express';
import http from 'http';
import { WebSocketServer } from 'ws';
import dotenv from 'dotenv';
import cors from 'cors';
import setupWs from './ws';
import pool from './db';
import colorsRoutes from './routes/colors';

dotenv.config();

const app = express();
const server = http.createServer(app);
const wss = new WebSocketServer({ server });

// Middleware
app.use(express.json());
app.use(cors());

setupWs(wss);

// Routes
app.get('/api', async (_, res) => {
  const result = await pool.query('SELECT NOW()');
  res.json({ time: result.rows[0].now });
});

// Colors routes
app.use('/api/colors', colorsRoutes);

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Express + WebSocket server running at http://localhost:${PORT}`);
});
