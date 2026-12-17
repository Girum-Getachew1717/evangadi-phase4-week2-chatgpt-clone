import express from "express";
import {
  createConversation,
  getConversations,
} from "./controller/chat.controller.js";

const router = express.Router();

router.post("/conversations", createConversation);
router.get("/conversations", getConversations);

export default router;
