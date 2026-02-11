import { setup } from "xstate";
import { chatActions } from "./actions";
import { chatGuards } from "./guards";

// Initial context for the chat machine
const initialContext = {
  messages: [],
  inputValue: "",
  userName: "",
  userEmail: "",
  lastQuestion: "",
  lastFeedback: "",
  isOpen: false,
};

// Delay configurations
const delays = {
  SHORT_DELAY: 800,
  MEDIUM_DELAY: 1500,
  LONG_DELAY: 2000,
};

export const chatMachine = setup({
  types: {
    context: {},
    events: {},
  },
  actions: chatActions,
  guards: chatGuards,
  delays,
}).createMachine({
  id: "chat",
  type: "parallel",
  context: initialContext,
  states: {
    // Widget visibility state
    widget: {
      initial: "closed",
      states: {
        closed: {
          on: {
            TOGGLE: { target: "open", actions: "openWidget" },
            OPEN: { target: "open", actions: "openWidget" },
          },
        },
        open: {
          on: {
            TOGGLE: { target: "closed", actions: "closeWidget" },
            CLOSE: { target: "closed", actions: "closeWidget" },
          },
        },
      },
    },
    // Conversation flow
    conversation: {
      initial: "welcome",
      states: {
        welcome: {
          entry: "addWelcomeMessage",
          on: {
            UPDATE_NAME: { actions: "updateName" },
            UPDATE_EMAIL: { actions: "updateEmail" },
            SUBMIT_USER_INFO: {
              target: "processingUserInfo",
              guard: "hasValidUserInfo",
            },
          },
        },
        processingUserInfo: {
          entry: "addUserInfoMessage",
          after: {
            SHORT_DELAY: "askingQuestion",
          },
        },
        askingQuestion: {
          entry: "addHowCanIHelpMessage",
          on: {
            TYPE: { actions: "updateInput" },
            SEND: {
              target: "processingQuestion",
              guard: "hasValidInput",
            },
          },
        },
        processingQuestion: {
          entry: ["addUserQuestion", "clearInput"],
          after: {
            MEDIUM_DELAY: "answering",
          },
        },
        answering: {
          entry: "addAnswerFromMockData",
          after: {
            SHORT_DELAY: "followUp",
          },
        },
        followUp: {
          entry: "addFollowUpQuestion",
          on: {
            TYPE: { actions: "updateInput" },
            SEND: {
              target: "processingFeedback",
              guard: "hasValidInput",
            },
          },
        },
        processingFeedback: {
          entry: ["addUserFeedback", "clearInput"],
          after: {
            SHORT_DELAY: [
              { target: "positive", guard: "isPositiveFeedback" },
              { target: "negative", guard: "isNegativeFeedback" },
            ],
          },
        },
        positive: {
          entry: "addPositiveResponse",
          on: {
            TYPE: { actions: "updateInput" },
            SEND: {
              target: "processingQuestion",
              guard: "hasValidInput",
            },
          },
        },
        negative: {
          entry: "addNegativeResponse",
          on: {
            CONNECT_AGENT: { target: "connectingAgent" },
            CREATE_TICKET: { target: "creatingTicket" },
          },
        },
        connectingAgent: {
          entry: "addAgentConnectMessage",
          type: "final",
        },
        creatingTicket: {
          entry: "addTicketMessage",
          on: {
            TYPE: { actions: "updateInput" },
            SEND: {
              target: "processingQuestion",
              guard: "hasValidInput",
            },
          },
        },
      },
    },
  },
});
