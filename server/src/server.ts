import "dotenv/config";
import http from "http";
import mongoose from "mongoose";
import cron, { type ScheduledTask } from "node-cron";
import app from "./app";
import { initializeSocket } from "./socket";
import { planTodayReminders } from "./services/reminderSchedulerService";
import { runReminderCron } from "./services/reminderCron";

const PORT = Number(process.env.PORT) || 5050;
const HOST = "0.0.0.0";
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  throw new Error("MONGO_URI is missing from .env");
}

let isShuttingDown = false;

const server = http.createServer(app);

initializeSocket(server);

let reminderPlanningTask: ScheduledTask | null = null;
let reminderRunnerTask: ScheduledTask | null = null;

const startCronJobs = async () => {
  await planTodayReminders();
  console.log("Reminder schedule created for today");

  reminderPlanningTask = cron.schedule("0 0 * * *", async () => {
    try {
      await planTodayReminders();
      console.log("Daily reminder schedule created");
    } catch (error) {
      console.error("Failed to plan daily reminders:", error);
    }
  });

  reminderRunnerTask = cron.schedule("* * * * *", async () => {
    try {
      await runReminderCron();
    } catch (error) {
      console.error("Failed to run reminder cron:", error);
    }
  });
};

const stopCronJobs = () => {
  reminderPlanningTask?.stop();
  reminderRunnerTask?.stop();
};

const gracefulShutdown = async (signal: string) => {
  if (isShuttingDown) return;
  isShuttingDown = true;

  console.log(`${signal} received. Shutting down gracefully...`);

  try {
    stopCronJobs();

    server.close(async () => {
      try {
        await mongoose.connection.close();
        console.log("MongoDB disconnected");
        process.exit(0);
      } catch (error) {
        console.error("Error during Mongo shutdown:", error);
        process.exit(1);
      }
    });
  } catch (error) {
    console.error("Error during server shutdown:", error);
    process.exit(1);
  }
};

const startServer = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected");

    await startCronJobs();

    server.listen(PORT, HOST, () => {
      console.log(`Server running on http://${HOST}:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

process.once("SIGINT", () => {
  void gracefulShutdown("SIGINT");
});

process.once("SIGTERM", () => {
  void gracefulShutdown("SIGTERM");
});

process.on("unhandledRejection", (reason) => {
  console.error("Unhandled rejection:", reason);
});

process.on("uncaughtException", (error) => {
  console.error("Uncaught exception:", error);
});

void startServer();