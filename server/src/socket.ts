import { Server, type Socket } from "socket.io";
import type { Server as HttpServer } from "http";
import type { ApiNotification } from "./types/notifications";

let io: Server | null = null;

const connectedUsers = new Map<string, Set<string>>();

export const initializeSocket = (server: HttpServer) => {
  const allowedOrigin = process.env.CLIENT_URL || "http://localhost:5173";

  io = new Server(server, {
    cors: {
      origin: allowedOrigin,
      credentials: true,
    },
  });

  io.on("connection", (socket: Socket) => {
    socket.on("notifications:register", (userId: string) => {
      if (!userId) {
        return;
      }

      const existingSockets = connectedUsers.get(userId) ?? new Set<string>();
      existingSockets.add(socket.id);
      connectedUsers.set(userId, existingSockets);
    });

    socket.on("disconnect", () => {
      for (const [userId, socketIds] of connectedUsers.entries()) {
        if (socketIds.has(socket.id)) {
          socketIds.delete(socket.id);

          if (socketIds.size === 0) {
            connectedUsers.delete(userId);
          } else {
            connectedUsers.set(userId, socketIds);
          }

          break;
        }
      }
    });
  });

  return io;
};

export const emitNotificationToUser = (
  userId: string,
  notification: ApiNotification
) => {
  if (!io) {
    return;
  }

  const socketIds = connectedUsers.get(userId);

  if (!socketIds || socketIds.size === 0) {
    return;
  }

  for (const socketId of socketIds) {
    io.to(socketId).emit("notifications:new", notification);
  }
};
