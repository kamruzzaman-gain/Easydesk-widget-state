const DocsPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">
            EasyDesk AI Chat Widget
          </h1>
          <p className="text-xl text-slate-300">Documentation & Usage Guide</p>
        </div>

        {/* Overview */}
        <Section title="Overview">
          <p className="text-slate-300 leading-relaxed">
            The EasyDesk AI Chat Widget is a React-based customer support
            chatbot that uses <Code>XState</Code> for state management. It
            provides an intelligent, flow-based conversation experience with
            user onboarding, knowledge base lookups, and escalation options.
          </p>
        </Section>

        {/* Architecture */}
        <Section title="Architecture">
          <div className="bg-slate-800 rounded-lg p-6 font-mono text-sm text-slate-300 overflow-x-auto">
            <pre>{`┌─────────────────────────────────────────────────────────┐
│                     Chat Widget                          │
├─────────────────────────────────────────────────────────┤
│  ┌───────────┐   ┌───────────┐   ┌───────────────────┐  │
│  │  UI Layer │◄──│  XState   │◄──│ Data & Utilities  │  │
│  │(Component)│   │ (Machine) │   │ (Helpers & KB)    │  │
│  └───────────┘   └───────────┘   └───────────────────┘  │
└─────────────────────────────────────────────────────────┘`}</pre>
          </div>

          <h3 className="text-lg font-semibold text-white mt-6 mb-3">
            File Structure
          </h3>
          <div className="bg-slate-800 rounded-lg p-4 font-mono text-sm text-slate-300">
            <pre>{`src/
├── components/
│   └── ChatWidget.jsx      # UI component
├── machines/
│   ├── chatMachine.js      # XState machine
│   ├── actions.js          # State actions
│   └── guards.js           # Validation guards
├── data/
│   └── knowledgeBase.js    # Mock data & messages
└── utils/
    └── chatHelpers.js      # Helper functions`}</pre>
          </div>
        </Section>

        {/* State Machine */}
        <Section title="State Machine Design">
          <p className="text-slate-300 mb-4">
            The chat widget uses a{" "}
            <strong className="text-white">parallel state machine</strong> with
            two independent regions:
          </p>

          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <Card title="Widget State" icon="🖥️">
              <p className="text-slate-400 text-sm mb-2">Controls visibility</p>
              <div className="flex items-center gap-2 text-slate-300">
                <StateBox>closed</StateBox>
                <span>⟷</span>
                <StateBox>open</StateBox>
              </div>
            </Card>
            <Card title="Conversation State" icon="💬">
              <p className="text-slate-400 text-sm mb-2">Manages chat flow</p>
              <div className="text-xs text-slate-400">
                welcome → askingQuestion → answering → followUp → feedback
              </div>
            </Card>
          </div>
        </Section>

        {/* Conversation Flow */}
        <Section title="Conversation Flow">
          <div className="space-y-4">
            <FlowStep
              step={1}
              title="Welcome (User Onboarding)"
              bot="Hi! 👋 Thanks for reaching out. Please provide your name and email to start a conversation."
              action="User fills in name and email form"
            />
            <FlowStep
              step={2}
              title="Asking Question"
              bot="How can I help you? Share your question or describe what you need, and I'll find the best way to assist."
              action="User types and sends their question"
            />
            <FlowStep
              step={3}
              title="Answering"
              bot="[Response from knowledge base based on keywords]"
              action="System searches knowledge base"
            />
            <FlowStep
              step={4}
              title="Follow-up"
              bot="Did this solve your problem?"
              action="User provides feedback"
            />
            <FlowStep
              step={5}
              title="Sentiment Analysis"
              bot="Analyzes user response to determine next step"
              action="Routes to positive or negative path"
            />
          </div>
        </Section>

        {/* Sentiment Analysis */}
        <Section title="Sentiment Analysis">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-900/30 border border-green-700 rounded-lg p-4">
              <h4 className="text-green-400 font-semibold mb-2">
                ✅ Positive Words
              </h4>
              <p className="text-slate-300 text-sm">
                yes, thanks, great, solved, works, perfect, awesome, helpful,
                excellent, amazing, happy, satisfied
              </p>
              <div className="mt-3 p-2 bg-green-900/50 rounded text-sm text-green-300">
                → "Great! 🎉 I'm glad I could help."
              </div>
            </div>
            <div className="bg-red-900/30 border border-red-700 rounded-lg p-4">
              <h4 className="text-red-400 font-semibold mb-2">
                ❌ Negative Words
              </h4>
              <p className="text-slate-300 text-sm">
                no, didn't, problem, issue, wrong, bad, terrible, frustrated,
                can't, won't, doesn't
              </p>
              <div className="mt-3 p-2 bg-red-900/50 rounded text-sm text-red-300">
                → Shows escalation options
              </div>
            </div>
          </div>
        </Section>

        {/* Knowledge Base */}
        <Section title="Knowledge Base Topics">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            <TopicCard
              icon="💰"
              title="Pricing"
              keywords="price, cost, plan, subscription"
            />
            <TopicCard
              icon="✨"
              title="Features"
              keywords="feature, capabilities, can it"
            />
            <TopicCard
              icon="🔗"
              title="Integration"
              keywords="api, webhook, slack, zapier"
            />
            <TopicCard
              icon="👤"
              title="Account"
              keywords="login, password, register"
            />
            <TopicCard
              icon="💸"
              title="Refund"
              keywords="refund, cancel, money back"
            />
            <TopicCard
              icon="🆘"
              title="Support"
              keywords="help, contact, agent, human"
            />
          </div>
        </Section>

        {/* Events */}
        <Section title="Events (User Actions)">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="py-3 px-4 text-slate-300 font-semibold">
                    Event
                  </th>
                  <th className="py-3 px-4 text-slate-300 font-semibold">
                    Description
                  </th>
                  <th className="py-3 px-4 text-slate-300 font-semibold">
                    Trigger
                  </th>
                </tr>
              </thead>
              <tbody className="text-slate-400 text-sm">
                <EventRow
                  event="TOGGLE"
                  desc="Open/close widget"
                  trigger="Chat button"
                />
                <EventRow
                  event="UPDATE_NAME"
                  desc="Update name field"
                  trigger="Input change"
                />
                <EventRow
                  event="UPDATE_EMAIL"
                  desc="Update email field"
                  trigger="Input change"
                />
                <EventRow
                  event="SUBMIT_USER_INFO"
                  desc="Submit user form"
                  trigger="Form submit"
                />
                <EventRow
                  event="TYPE"
                  desc="Update message"
                  trigger="Input change"
                />
                <EventRow
                  event="SEND"
                  desc="Send message"
                  trigger="Form submit"
                />
                <EventRow
                  event="CONNECT_AGENT"
                  desc="Connect to agent"
                  trigger="Button click"
                />
                <EventRow
                  event="CREATE_TICKET"
                  desc="Create ticket"
                  trigger="Button click"
                />
              </tbody>
            </table>
          </div>
        </Section>

        {/* UI Components */}
        <Section title="UI Components">
          <div className="grid md:grid-cols-3 gap-4">
            <Card title="Toggle Button" icon="🔘">
              <ul className="text-slate-400 text-sm space-y-1">
                <li>• Fixed bottom-right</li>
                <li>• Chat/close icons</li>
                <li>• Animated transitions</li>
              </ul>
            </Card>
            <Card title="Chat Window" icon="💬">
              <ul className="text-slate-400 text-sm space-y-1">
                <li>• Gradient header</li>
                <li>• Scrollable messages</li>
                <li>• Dynamic input area</li>
              </ul>
            </Card>
            <Card title="Messages" icon="📝">
              <ul className="text-slate-400 text-sm space-y-1">
                <li>• User: indigo, right</li>
                <li>• Bot: white, left</li>
                <li>• Timestamps</li>
              </ul>
            </Card>
          </div>
        </Section>

        {/* Tech Stack */}
        <Section title="Technical Stack">
          <div className="flex flex-wrap gap-3">
            <TechBadge name="React 19" color="bg-blue-600" />
            <TechBadge name="XState 5" color="bg-purple-600" />
            <TechBadge name="Tailwind CSS 4" color="bg-cyan-600" />
            <TechBadge name="Vite 7" color="bg-yellow-600" />
          </div>

          <h3 className="text-lg font-semibold text-white mt-6 mb-3">
            Why XState?
          </h3>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="flex items-start gap-2 text-slate-300">
              <span className="text-green-400">✓</span>
              <span>Predictable state transitions</span>
            </div>
            <div className="flex items-start gap-2 text-slate-300">
              <span className="text-green-400">✓</span>
              <span>Visual debugging with Stately</span>
            </div>
            <div className="flex items-start gap-2 text-slate-300">
              <span className="text-green-400">✓</span>
              <span>No impossible states</span>
            </div>
            <div className="flex items-start gap-2 text-slate-300">
              <span className="text-green-400">✓</span>
              <span>Easy to test</span>
            </div>
          </div>
        </Section>

        {/* Footer */}
        <div className="mt-12 text-center text-slate-500 text-sm">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="font-bold">Kamruz Zaman</span> All rights reserved
          </p>
        </div>
      </div>
    </div>
  );
};

// Helper Components
const Section = ({ title, children }) => (
  <section className="mb-10">
    <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
      <span className="w-1 h-6 bg-indigo-500 rounded-full"></span>
      {title}
    </h2>
    {children}
  </section>
);

const Card = ({ title, icon, children }) => (
  <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
    <h4 className="text-white font-semibold mb-2">
      {icon} {title}
    </h4>
    {children}
  </div>
);

const Code = ({ children }) => (
  <code className="bg-slate-700 px-2 py-0.5 rounded text-indigo-300 text-sm">
    {children}
  </code>
);

const StateBox = ({ children }) => (
  <span className="bg-slate-700 px-3 py-1 rounded text-sm text-indigo-300">
    {children}
  </span>
);

const FlowStep = ({ step, title, bot, action }) => (
  <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
    <div className="flex items-center gap-3 mb-2">
      <span className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
        {step}
      </span>
      <h4 className="text-white font-semibold">{title}</h4>
    </div>
    <div className="ml-11 space-y-2">
      <p className="text-slate-400 text-sm">
        <span className="text-indigo-400">Bot:</span> "{bot}"
      </p>
      <p className="text-slate-500 text-sm">
        <span className="text-slate-400">Action:</span> {action}
      </p>
    </div>
  </div>
);

const TopicCard = ({ icon, title, keywords }) => (
  <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-3">
    <div className="flex items-center gap-2 mb-1">
      <span>{icon}</span>
      <span className="text-white font-medium">{title}</span>
    </div>
    <p className="text-slate-500 text-xs">{keywords}</p>
  </div>
);

const EventRow = ({ event, desc, trigger }) => (
  <tr className="border-b border-slate-800">
    <td className="py-2 px-4">
      <code className="bg-slate-700 px-2 py-0.5 rounded text-indigo-300 text-xs">
        {event}
      </code>
    </td>
    <td className="py-2 px-4">{desc}</td>
    <td className="py-2 px-4">{trigger}</td>
  </tr>
);

const TechBadge = ({ name, color }) => (
  <span
    className={`${color} px-3 py-1 rounded-full text-white text-sm font-medium`}
  >
    {name}
  </span>
);

export default DocsPage;
