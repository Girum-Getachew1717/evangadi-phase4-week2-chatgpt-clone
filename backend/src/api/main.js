import express from "express";
import chatRouter from "./chat/chat.route.js";

const router = express.Router();

router.use("/chat", chatRouter);
// router.use("/admin", adminRouter);

export default router;
