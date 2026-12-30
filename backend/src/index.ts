import http from 'node:http';
import crypto from 'node:crypto';
import express from 'express';
import cors from 'cors';
import { Server } from 'socket.io';

export interface ChatMessage {
  id: string;
  room: string;
  author: string;
  text: string;
  timestamp: string;
}

const ROOMS = [
  { id: 'general', name: 'General', description: 'Conversación abierta y anuncios del equipo' },
  { id: 'frontend', name: 'Frontend', description: 'React, Next.js, Vue, Svelte, Astro y UI/UX' },
  { id: 'backend', name: 'Backend', description: 'Node.js, Express, NestJS, Fastify, GraphQL' },
  { id: 'devops', name: 'DevOps', description: 'Docker, Kubernetes, CI/CD y Cloud' },
  { id: 'ia', name: 'IA & LLMs', description: 'Agentes, prompts, RAG y herramientas de IA' },
];

const historyByRoom = new Map<string, ChatMessage[]>(
  ROOMS.map((r) => [
    r.id,
    [
      {
        id: crypto.randomUUID(),
        room: r.id,
        author: 'PulseBot',
        text: `¡Bienvenidos a #${r.name}! ${r.description}.`,
        timestamp: new Date().toISOString(),
      },
    ],
  ])
);

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' },
});

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'pulsechat-socketio-backend',
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/rooms', (_req, res) => {
  const data = ROOMS.map((r) => ({
    ...r,
    messageCount: historyByRoom.get(r.id)?.length ?? 0,
    onlineCount: io.sockets.adapter.rooms.get(r.id)?.size ?? 0,
  }));
  res.json({ data });
});

io.on('connection', (socket) => {
  let currentRoom = 'general';
  let currentUser = 'Invitado';

  socket.on('join_room', (payload: { room: string; username: string }) => {
    const targetRoom = ROOMS.some((r) => r.id === payload?.room) ? payload.room : 'general';
    currentUser = payload?.username?.trim() || 'Invitado';

    if (currentRoom) {
      socket.leave(currentRoom);
    }
    currentRoom = targetRoom;
    socket.join(currentRoom);

    socket.emit('room_history', {
      room: currentRoom,
      messages: historyByRoom.get(currentRoom) ?? [],
    });

    io.to(currentRoom).emit('room_users', {
      room: currentRoom,
      onlineCount: io.sockets.adapter.rooms.get(currentRoom)?.size ?? 1,
    });
  });

  socket.on('send_message', (payload: { room: string; author: string; text: string }) => {
    const text = payload?.text?.trim();
    if (!text) return;
    const room = ROOMS.some((r) => r.id === payload?.room) ? payload.room : currentRoom;
    const author = payload?.author?.trim() || currentUser;

    const msg: ChatMessage = {
      id: crypto.randomUUID(),
      room,
      author,
      text,
      timestamp: new Date().toISOString(),
    };

    const list = historyByRoom.get(room) ?? [];
    list.push(msg);
    if (list.length > 100) list.shift();
    historyByRoom.set(room, list);

    io.to(room).emit('receive_message', msg);
  });

  socket.on('typing', (payload: { room: string; username: string }) => {
    socket.to(payload?.room || currentRoom).emit('user_typing', {
      username: payload?.username || currentUser,
    });
  });

  socket.on('disconnect', () => {
    io.to(currentRoom).emit('room_users', {
      room: currentRoom,
      onlineCount: io.sockets.adapter.rooms.get(currentRoom)?.size ?? 0,
    });
  });
});

const PORT = Number(process.env.PORT) || 4004;
server.listen(PORT, () => {
  console.log(`PulseChat Socket.io API running on http://localhost:${PORT}`);
});
