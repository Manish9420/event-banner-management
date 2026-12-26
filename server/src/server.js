
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { prisma } from "./config/database.js";
import eventRoutes from "./routes/event.routes.js";
import { errorHandler } from "./middlewares/error.middleware.js";

dotenv.config();

const app = express();
app.use("/uploads", express.static("uploads"));

app.use(cors());
app.use(express.json());
app.use("/api/events", eventRoutes);


app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Event Banner API is running!",
  });
});

const PORT = process.env.PORT || 5000;


app.get("/test-db", async (req, res) => {
  try {
    const events = await prisma.event.findMany();

    res.json({
      success: true,
      message: "Database connected successfully!",
      data: events,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
