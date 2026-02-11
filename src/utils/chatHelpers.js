import {
  knowledgeBase,
  defaultResponse,
  sentimentWords,
  botMessages,
} from "../data/knowledgeBase";

// Analyze sentiment of user text
export const analyzeSentiment = (text) => {
  const lowerText = text.toLowerCase();

  const positiveCount = sentimentWords.positive.filter((word) =>
    lowerText.includes(word),
  ).length;

  const negativeCount = sentimentWords.negative.filter((word) =>
    lowerText.includes(word),
  ).length;

  if (positiveCount > negativeCount) return "positive";
  if (negativeCount > positiveCount) return "negative";
  return "neutral";
};

// Find answer from knowledge base based on question
export const findAnswer = (question) => {
  const lowerQuestion = question.toLowerCase();

  for (const [, data] of Object.entries(knowledgeBase)) {
    if (data.keywords?.some((keyword) => lowerQuestion.includes(keyword))) {
      return data.answer;
    }
  }

  return defaultResponse.answer;
};

// Create a bot message object
export const createBotMessage = (text, type = "text") => ({
  id: Date.now(),
  text,
  sender: "bot",
  type,
  timestamp: new Date(),
});

// Create a user message object
export const createUserMessage = (text) => ({
  id: Date.now(),
  text,
  sender: "user",
  type: "text",
  timestamp: new Date(),
});

// Generate a random ticket ID
export const generateTicketId = () => Math.floor(Math.random() * 90000) + 10000;

// Format time for display
export const formatTime = (date) => {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

// Re-export bot messages for convenience
export { botMessages };
