import db from "../../../../db/dbConfig.js";
import { GoogleGenerativeAI } from "@google/generative-ai";

const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

const geminiClient = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

function mapConversation(row) {
  return {
    id: row.id,
    role: row.role,
    content: row.content,
    tokenCount: row.token_count,
    createdAt: row.created_at,
  };
}

export const getRecentConversationRows = async (limit = 5) => {
  const [rows] = await db.query(
    `SELECT id, role, content, token_count, created_at
     FROM conversations
     ORDER BY id DESC
     LIMIT ?`,
    [limit]
  );
  return rows.reverse();
};

const generateAssistantAnswer = async ({ historyRows, question }) => {
  const model = geminiClient.getGenerativeModel({
    model: GEMINI_MODEL,
    systemInstruction:
      "You are a helpful programming tutor. Only answer programming and software development questions. If the user asks about anything else, politely refuse and ask them to ask a programming-related question.",
  });

  const history = historyRows.map((row) => ({
    role: row.role === "assistant" ? "model" : "user",
    parts: [{ text: row.content }],
  }));

  // Gemini chat history must start with a user turn
  while (history.length && history[0].role !== "user") {
    history.shift();
  }

  const chat = model.startChat({ history });
  const result = await chat.sendMessage(question);
  const response = result.response;
  const content = response.text();
  const usage = response.usageMetadata || {};

  console.log(usage);

  return {
    content,
    tokenCount: usage.candidatesTokenCount ?? usage.totalTokenCount ?? 0,
  };
};

export async function createConversationService(question) {
  try {
    if (!question || !String(question).trim()) {
      throw new Error("Question is required");
    }

    if (!process.env.GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY is missing in .env");
    }

    const historyRows = await getRecentConversationRows(5);
    const assistantAnswer = await generateAssistantAnswer({
      historyRows,
      question,
    });

    const [userInsert] = await db.query(
      `INSERT INTO conversations (role, content, token_count) VALUES (?, ?, ?)`,
      ["user", question, 0]
    );

    const [assistantInsert] = await db.query(
      `INSERT INTO conversations (role, content, token_count) VALUES (?, ?, ?)`,
      ["assistant", assistantAnswer.content, assistantAnswer.tokenCount]
    );

    const [[userRow]] = await db.query(
      `SELECT id, role, content, token_count, created_at FROM conversations WHERE id = ?`,
      [userInsert.insertId]
    );
    const [[assistantRow]] = await db.query(
      `SELECT id, role, content, token_count, created_at FROM conversations WHERE id = ?`,
      [assistantInsert.insertId]
    );

    return {
      userConversation: mapConversation(userRow),
      assistantConversation: mapConversation(assistantRow),
    };
  } catch (error) {
    throw error;
  }
}

export async function getConversationsService() {
  try {
    const rows = await getRecentConversationRows(100);
    return rows.map(mapConversation);
  } catch (error) {
    throw error;
  }
}
