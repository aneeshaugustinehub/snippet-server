import { Server } from "socket.io";
import jwt from "jsonwebtoken";

let io;
const online = new Map(); // userId -> socketId

export function initSocket(httpServer) {
  const allowedOrigins = process.env.CLIENT_URL
    ? process.env.CLIENT_URL.split(",")
    : ["http://localhost:5173", "http://10.179.226.129:5173"];

  io = new Server(httpServer, {
    cors: { origin: allowedOrigins, credentials: true },
  });

  io.use((socket, next) => {
    try {
      const payload = jwt.verify(socket.handshake.auth.token, process.env.JWT_SECRET);
      socket.userId = String(payload.id);
      next();
    } catch {
      next(new Error("unauthorized"));
    }
  });

  io.on("connection", (socket) => {
    online.set(socket.userId, socket.id);
    socket.on("disconnect", () => online.delete(socket.userId));
  });

  return io;
}

export const getIO = () => io;
export const getSocketId = (userId) => online.get(String(userId));