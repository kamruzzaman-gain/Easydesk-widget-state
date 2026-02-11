import { useRef, useEffect } from "react";
import { useMachine } from "@xstate/react";
import { chatMachine } from "../machines/chatMachine";
import { formatTime } from "../utils/chatHelpers";

const ChatWidget = () => {
  const [state, send] = useMachine(chatMachine);
  const { messages, inputValue, userName, userEmail, isOpen } = state.context;

  // Check current conversation state
  const isWelcomeState = state.matches({ conversation: "welcome" });
  const isNegativeState = state.matches({ conversation: "negative" });
  const isTyping =
    state.matches({ conversation: "processingUserInfo" }) ||
    state.matches({ conversation: "processingQuestion" }) ||
    state.matches({ conversation: "answering" }) ||
    state.matches({ conversation: "processingFeedback" });

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    send({ type: "SEND" });
  };

  const handleInputChange = (e) => {
    send({ type: "TYPE", value: e.target.value });
  };

  const handleNameChange = (e) => {
    send({ type: "UPDATE_NAME", value: e.target.value });
  };

  const handleEmailChange = (e) => {
    send({ type: "UPDATE_EMAIL", value: e.target.value });
  };

  const handleSubmitUserInfo = (e) => {
    e.preventDefault();
    send({ type: "SUBMIT_USER_INFO" });
  };

  const handleConnectAgent = () => {
    send({ type: "CONNECT_AGENT" });
  };

  const handleCreateTicket = () => {
    send({ type: "CREATE_TICKET" });
  };

  const handleToggle = () => {
    send({ type: "TOGGLE" });
  };

  // Render user info form
  const renderUserInfoForm = () => (
    <form
      onSubmit={handleSubmitUserInfo}
      className="p-4 bg-white border-t border-slate-200"
    >
      <div className="space-y-3">
        <input
          type="text"
          value={userName}
          onChange={handleNameChange}
          placeholder="Your name"
          className="w-full px-4 py-2 bg-slate-100 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
        />
        <input
          type="email"
          value={userEmail}
          onChange={handleEmailChange}
          placeholder="Your email"
          className="w-full px-4 py-2 bg-slate-100 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
        />
        <button
          type="submit"
          disabled={!userName.trim() || !userEmail.includes("@")}
          className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-colors text-sm"
        >
          Start Conversation
        </button>
      </div>
    </form>
  );

  // Render escalation options
  const renderEscalationOptions = () => (
    <div className="p-4 bg-white border-t border-slate-200">
      <div className="flex gap-2">
        <button
          onClick={handleConnectAgent}
          className="flex-1 py-2 px-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors text-sm flex items-center justify-center gap-2"
        >
          <span>💬</span> Chat with agent
        </button>
        <button
          onClick={handleCreateTicket}
          className="flex-1 py-2 px-3 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg transition-colors text-sm flex items-center justify-center gap-2"
        >
          <span>📨</span> Create ticket
        </button>
      </div>
    </div>
  );

  // Render message input
  const renderMessageInput = () => (
    <form
      onSubmit={handleSendMessage}
      className="p-4 bg-white border-t border-slate-200"
    >
      <div className="flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          placeholder="Type your message..."
          className="flex-1 px-4 py-2 bg-slate-100 rounded-full text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
        />
        <button
          type="submit"
          className="w-10 h-10 bg-indigo-600 hover:bg-indigo-700 rounded-full flex items-center justify-center transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
            />
          </svg>
        </button>
      </div>
    </form>
  );

  // Determine which input to render
  const renderInput = () => {
    if (isWelcomeState) return renderUserInfoForm();
    if (isNegativeState) return renderEscalationOptions();
    return renderMessageInput();
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={handleToggle}
        className={`fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 z-50 ${
          isOpen
            ? "bg-slate-600 hover:bg-slate-700 rotate-0"
            : "bg-indigo-600 hover:bg-indigo-700"
        }`}
      >
        {isOpen ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
        )}
      </button>

      {/* Chat Window */}
      <div
        className={`fixed bottom-24 right-6 w-96 bg-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 z-50 ${
          isOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-white font-semibold">EasyDesk AI</h3>
              <p className="text-white/70 text-sm flex items-center gap-1">
                <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                Online
              </p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="h-80 overflow-y-auto p-4 bg-slate-50">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex mb-4 ${
                message.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[80%] ${
                  message.sender === "user"
                    ? "bg-indigo-600 text-white rounded-2xl rounded-br-sm"
                    : "bg-white text-slate-800 rounded-2xl rounded-bl-sm shadow-sm border border-slate-200"
                } px-4 py-3`}
              >
                <p className="text-sm">{message.text}</p>
                <p
                  className={`text-xs mt-1 ${
                    message.sender === "user"
                      ? "text-indigo-200"
                      : "text-slate-400"
                  }`}
                >
                  {formatTime(message.timestamp)}
                </p>
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex justify-start mb-4">
              <div className="bg-white text-slate-800 rounded-2xl rounded-bl-sm shadow-sm border border-slate-200 px-4 py-3">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></span>
                  <span
                    className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0.1s" }}
                  ></span>
                  <span
                    className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  ></span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Dynamic Input Area */}
        {renderInput()}

        {/* Footer */}
        <div className="px-4 py-2 bg-slate-100 text-center">
          <p className="text-xs text-slate-400">
            Powered by{" "}
            <span className="font-semibold text-indigo-600">EasyDesk AI</span>
          </p>
        </div>
      </div>
    </>
  );
};

export default ChatWidget;
