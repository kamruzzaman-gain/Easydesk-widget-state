// Mock knowledge base for answering questions
export const knowledgeBase = {
  pricing: {
    keywords: [
      "price",
      "pricing",
      "cost",
      "how much",
      "plan",
      "subscription",
      "payment",
      "pay",
    ],
    answer:
      "Our pricing plans start at $29/month for the Starter plan, $79/month for Professional, and $199/month for Enterprise. All plans include a 14-day free trial. Would you like me to help you choose the right plan?",
  },
  features: {
    keywords: [
      "feature",
      "what can",
      "capabilities",
      "functionality",
      "does it",
      "can it",
      "able to",
    ],
    answer:
      "EasyDesk AI offers: ✨ AI-powered chat support, 📊 Analytics dashboard, 🔗 Multi-channel integration, 🤖 Custom chatbot training, and 📱 Mobile app support. Is there a specific feature you'd like to know more about?",
  },
  integration: {
    keywords: [
      "integrate",
      "integration",
      "connect",
      "api",
      "webhook",
      "slack",
      "zapier",
      "shopify",
    ],
    answer:
      "We integrate with 50+ popular tools including Slack, Shopify, Zendesk, Salesforce, and more. We also offer a REST API and webhooks for custom integrations. Need help setting up a specific integration?",
  },
  account: {
    keywords: [
      "account",
      "login",
      "password",
      "reset",
      "sign in",
      "sign up",
      "register",
    ],
    answer:
      "For account issues: Go to Settings → Account to manage your profile. To reset your password, click 'Forgot Password' on the login page. If you're locked out, I can help connect you with support.",
  },
  refund: {
    keywords: ["refund", "cancel", "money back", "cancellation", "unsubscribe"],
    answer:
      "We offer a 30-day money-back guarantee. To cancel, go to Settings → Billing → Cancel Subscription. Refunds are processed within 5-7 business days. Would you like me to guide you through the process?",
  },
  support: {
    keywords: [
      "help",
      "support",
      "contact",
      "speak",
      "human",
      "agent",
      "person",
    ],
    answer:
      "Our support team is available 24/7. You can reach us via live chat, email (support@easydesk.ai), or schedule a call. Average response time is under 5 minutes. How would you prefer to connect?",
  },
};

// Default response when no match found
export const defaultResponse = {
  answer:
    "I found some information that might help. Our team handles requests like yours regularly. Let me provide you with the most relevant details based on your question.",
};

// Bot messages templates
export const botMessages = {
  welcome:
    "Hi! 👋 Thanks for reaching out. Please provide your name and email to start a conversation.",
  greeting: (name) => `Nice to meet you, ${name}! 😊`,
  howCanIHelp:
    "How can I help you? Share your question or describe what you need, and I'll find the best way to assist.",
  followUp: "Did this solve your problem?",
  positiveResponse:
    "Great! 🎉 I'm glad I could help. Is there anything else you'd like to know?",
  negativeResponse:
    "No problem — I'll get you connected with our support team. How would you like to continue?",
  connectingAgent:
    "Perfect! I'm connecting you with a live agent now. Please hold on, someone will be with you shortly... 🔄",
  ticketCreated: (name, email, ticketId) =>
    `Thanks ${name}! I've created a support ticket for you. Our team will reach out to ${email} within 24 hours. Ticket #${ticketId}`,
};

// Sentiment analysis word lists
export const sentimentWords = {
  positive: [
    "yes",
    "thank",
    "thanks",
    "great",
    "awesome",
    "perfect",
    "helpful",
    "solved",
    "works",
    "working",
    "good",
    "excellent",
    "amazing",
    "love",
    "happy",
    "satisfied",
    "absolutely",
    "definitely",
    "sure",
    "yep",
    "yeah",
  ],
  negative: [
    "no",
    "not",
    "didn't",
    "doesn't",
    "don't",
    "cant",
    "can't",
    "won't",
    "wouldn't",
    "problem",
    "issue",
    "still",
    "need",
    "help",
    "wrong",
    "bad",
    "terrible",
    "awful",
    "frustrated",
    "angry",
    "nope",
    "unfortunately",
  ],
};
