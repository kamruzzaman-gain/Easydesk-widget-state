import { assign } from "xstate";
import {
  createBotMessage,
  createUserMessage,
  findAnswer,
  generateTicketId,
  botMessages,
} from "../utils/chatHelpers";

export const chatActions = {
  // Widget actions
  openWidget: assign({ isOpen: true }),
  closeWidget: assign({ isOpen: false }),
  toggleWidget: assign({ isOpen: ({ context }) => !context.isOpen }),

  // Input actions
  updateInput: assign({ inputValue: ({ event }) => event.value }),
  updateName: assign({ userName: ({ event }) => event.value }),
  updateEmail: assign({ userEmail: ({ event }) => event.value }),
  clearInput: assign({ inputValue: "" }),

  // Message actions
  addWelcomeMessage: assign({
    messages: ({ context }) => [
      ...context.messages,
      createBotMessage(botMessages.welcome, "welcome"),
    ],
  }),

  addUserInfoMessage: assign({
    messages: ({ context }) => [
      ...context.messages,
      createBotMessage(botMessages.greeting(context.userName), "text"),
    ],
  }),

  addHowCanIHelpMessage: assign({
    messages: ({ context }) => [
      ...context.messages,
      createBotMessage(botMessages.howCanIHelp, "text"),
    ],
  }),

  addUserQuestion: assign({
    messages: ({ context }) => [
      ...context.messages,
      createUserMessage(context.inputValue.trim()),
    ],
    lastQuestion: ({ context }) => context.inputValue.trim(),
  }),

  addAnswerFromMockData: assign({
    messages: ({ context }) => {
      const answer = findAnswer(context.lastQuestion);
      return [...context.messages, createBotMessage(answer, "text")];
    },
  }),

  addFollowUpQuestion: assign({
    messages: ({ context }) => [
      ...context.messages,
      createBotMessage(botMessages.followUp, "followup"),
    ],
  }),

  addUserFeedback: assign({
    messages: ({ context }) => [
      ...context.messages,
      createUserMessage(context.inputValue.trim()),
    ],
    lastFeedback: ({ context }) => context.inputValue.trim(),
  }),

  addPositiveResponse: assign({
    messages: ({ context }) => [
      ...context.messages,
      createBotMessage(botMessages.positiveResponse, "text"),
    ],
  }),

  addNegativeResponse: assign({
    messages: ({ context }) => [
      ...context.messages,
      createBotMessage(botMessages.negativeResponse, "escalation"),
    ],
  }),

  addAgentConnectMessage: assign({
    messages: ({ context }) => [
      ...context.messages,
      createUserMessage("💬 Chat with an agent"),
      createBotMessage(botMessages.connectingAgent, "text"),
    ],
  }),

  addTicketMessage: assign({
    messages: ({ context }) => {
      const ticketId = generateTicketId();
      return [
        ...context.messages,
        createUserMessage("📨 Create a support ticket"),
        createBotMessage(
          botMessages.ticketCreated(
            context.userName,
            context.userEmail,
            ticketId,
          ),
          "text",
        ),
      ];
    },
  }),
};
