import {
  createConversationService,
  getConversationsService,
} from "../service/chat.service.js";

export async function createConversation(req, res, next) {
  try {
    const { question } = req.body;
    const data = await createConversationService(question);
    res.status(201).json({
      success: true,
      message: "Conversation posted successfully.",
      data,
    });
  } catch (error) {
    next(error);
  }
}

export async function getConversations(req, res, next) {
  try {
    const data = await getConversationsService();
    res.status(200).json({
      success: true,
      message: "Conversations fetched successfully.",
      data,
    });
  } catch (error) {
    next(error);
  }
}
