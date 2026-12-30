# 💬 PulseChat — Real-Time Chat Rooms (Astro + Socket.io)

![Astro](https://img.shields.io/badge/Astro-FF5D01?style=flat&logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white)
![Socket.io](https://img.shields.io/badge/Socket.io-010101?style=flat&logo=socketdotio&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white)

🇺🇸 **English:** Real-time multi-room chat application built with **Astro 5 + Tailwind CSS + Socket.io Client** on the frontend and **Node.js + Express + Socket.io + TypeScript** on the backend. Supports themed channels, live online user counters, typing indicators, and instant message broadcasting.

🇪🇸 **Español:** Aplicación de chat en tiempo real por salas construida con **Astro 5 + Tailwind CSS + Socket.io Client** en el frontend y **Node.js + Express + Socket.io + TypeScript** en el backend. Incluye canales temáticos, contador de usuarios en línea, indicador de escritura y mensajería instantánea por WebSockets.

---

## ⚡ WebSocket Events & REST Endpoints

- `GET /api/health` — Server status
- `GET /api/rooms` — Rooms metadata & online counts
- `join_room` / `room_history` / `room_users` — Channel switching & presence
- `send_message` / `receive_message` — Instant real-time messaging
- `typing` / `user_typing` — Live typing indicator

---

## 🚀 Quick Start / Ejecución local

### 1. Backend (Express + Socket.io)
```bash
cd backend
npm install
npm run dev
```
WebSocket & REST server runs at `http://localhost:4004`.

### 2. Frontend (Astro)
```bash
cd frontend
npm install
npm run dev
```
App runs at `http://localhost:4321`.
