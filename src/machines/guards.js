import { analyzeSentiment } from "../utils/chatHelpers";

export const chatGuards = {
  hasValidInput: ({ context }) => context.inputValue.trim().length > 0,

  hasValidUserInfo: ({ context }) =>
    context.userName.trim().length > 0 &&
    context.userEmail.trim().length > 0 &&
    context.userEmail.includes("@"),

  isPositiveFeedback: ({ context }) => {
    const sentiment = analyzeSentiment(context.lastFeedback);
    return sentiment === "positive";
  },

  isNegativeFeedback: ({ context }) => {
    const sentiment = analyzeSentiment(context.lastFeedback);
    return sentiment === "negative" || sentiment === "neutral";
  },
};
