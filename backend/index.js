import "dotenv/config";
import express from "express";
import cors from "cors";
import db from "./db/dbConfig.js";
import mainRouter from "./src/api/main.js";
import errorHandler from "./src/middleware/errorHandler.js";

const app = express();
const PORT = process.env.PORT || 3888;

app.use(cors());
app.use(express.json());
app.use("/api", mainRouter);
app.use(errorHandler);

async function startServer() {
  try {
    const connection = await db.getConnection();
    console.log("Database connected");
    connection.release();

    app.listen(PORT, () => {
      console.log(`Server is running on port http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error(error.message);
  }
}

startServer();
