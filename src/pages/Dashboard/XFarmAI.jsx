import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot,
  Send,
  Sprout,
  Wheat,
  CloudRain,
  Droplets,
  Bug,
  DollarSign,
} from 'lucide-react';
import GlassCard from '../../components/ui/GlassCard.jsx';
import GlassButton from '../../components/ui/GlassButton.jsx';
import LiquidIcon from '../../components/ui/LiquidIcon.jsx';
import SectionTitle from '../../components/ui/SectionTitle.jsx';


// Placeholder question set — clicking one fills the input box only
const suggestedQuestions = [
  { id: 1, icon: Sprout, label: '🍅 Tomato leaves turning yellow' },
  { id: 2, icon: Wheat, label: '🌾 Best crop this season?' },
  { id: 3, icon: CloudRain, label: '🌧 Will it rain tomorrow?' },
  { id: 4, icon: Droplets, label: '💧 Water requirement for paddy' },
  { id: 5, icon: Bug, label: '🐛 White spots on leaves' },
  { id: 6, icon: DollarSign, label: '💰 Should I sell tomatoes today?' },
];

// Dummy response generator — no API yet, keyword-matched canned answers
function getFakeResponse(question) {
  const q = question.toLowerCase();

  if (q.includes('yellow')) {
    return 'Based on your question, nitrogen deficiency may be causing yellow leaves. Consider a balanced NPK top-dressing and check the soil moisture level around the roots.';
  }
  if (q.includes('best crop') || q.includes('season')) {
    return 'For the current season and typical soil conditions in your region, short-duration paddy or pulses tend to perform well. A soil test would help narrow this down further.';
  }
  if (q.includes('rain')) {
    return 'Current patterns suggest a moderate chance of rain in the next 24-48 hours. I would hold off on any spraying until conditions clear up.';
  }
  if (q.includes('water') || q.includes('paddy')) {
    return 'Paddy typically needs 5-10 cm of standing water during the vegetative stage, tapering off closer to harvest. Avoid letting the field fully dry until grain filling is done.';
  }
  if (q.includes('white spot') || q.includes('spot')) {
    return 'White spots on leaves are often a sign of fungal infection like powdery mildew. A sulfur-based fungicide applied early morning usually helps control the spread.';
  }
  if (q.includes('sell') || q.includes('price')) {
    return 'Tomato prices are expected to rise in the next 2 days based on recent market trends. Consider waiting before selling if storage allows.';
  }

  return "That's a good question. Based on general farming best practices, I'd recommend monitoring the crop closely over the next few days and checking soil and moisture conditions before taking action.";
}

const heroVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

const bubbleVariants = {
  hidden: { opacity: 0, y: 12, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.3, ease: 'easeOut' } },
};

export default function XFarmAI() {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'ai',
      text: 'Hi, I am XFarm AI. Ask me anything about your crops, soil, weather, or the market.',
    },
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages, isThinking]);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed || isThinking) return;

    const userMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsThinking(true);

    setTimeout(() => {
  const aiMessage = {
    id: `a-${Date.now()}`,
    role: "ai",
    text: getFakeResponse(trimmed),
  };

  setMessages((prev) => [...prev, aiMessage]);
  setIsThinking(false);
}, 1800);
  };

  const handleSend = () => {
    sendMessage(input);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSuggestedClick = (label) => {
    setInput(label);
  };

  return (
    <motion.section
      variants={container}
      initial="hidden"
      animate="show"
      className="flex flex-col gap-6 pb-32"
    >
      {/* Hero */}
      <motion.div variants={heroVariants}>
        <GlassCard padding="lg">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-center sm:gap-6 sm:text-left">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <LiquidIcon icon={Bot} size="lg" tone="green" />
            </motion.div>
            <div className="flex flex-col gap-2">
              <SectionTitle
                eyebrow="AI Assistant"
                title="🤖 XFarm AI"
                subtitle="Your Smart Farming Assistant"
            />
              <p className="text-sm leading-relaxed text-neutral-500">
                Ask anything about{' '}
                <span className="font-medium text-neutral-700">
                  Crops, Plant Diseases, Fertilizers, Soil, Weather, Irrigation, Market
                  Prices
                </span>{' '}
                and get instant guidance.
              </p>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Suggested questions */}
      <motion.div variants={item}>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.1em] text-green-600">
          Suggested Questions
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {suggestedQuestions.map((q) => (
            <GlassCard
              key={q.id}
              padding="sm"
              onClick={() => handleSuggestedClick(q.label)}
              className="flex items-center gap-3"
            >
              <LiquidIcon icon={q.icon} size="sm" tone="white" />
              <span className="text-sm font-medium text-neutral-800">{q.label}</span>
            </GlassCard>
          ))}
        </div>
      </motion.div>

      {/* Chat section */}
      <motion.div variants={item}>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.1em] text-green-600">
          Chat
        </p>
        <GlassCard padding="md" hoverLift={false} className="overflow-hidden">
          <div
            ref={scrollRef}
            className="flex max-h-[28rem] min-h-[20rem] flex-col gap-4 overflow-y-auto px-1 py-1"
          >
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  variants={bubbleVariants}
                  initial="hidden"
                  animate="show"
                  exit={{ opacity: 0 }}
                  className={[
                    'flex w-full items-end gap-2',
                    msg.role === 'user' ? 'justify-end' : 'justify-start',
                  ].join(' ')}
                >
                  {msg.role === 'ai' && (
                    <div className="flex-shrink-0">
                      <LiquidIcon icon={Bot} size="sm" tone="green" />
                    </div>
                  )}
                  <div
                    className={[
                      'max-w-[78%] rounded-[22px] px-4 py-2.5 text-sm leading-relaxed sm:max-w-[65%]',
                      msg.role === 'user'
                        ? 'bg-gradient-to-b from-green-500 to-green-600 text-white shadow-[0_8px_20px_-8px_rgba(34,139,74,0.45)]'
                        : 'border border-white/70 bg-white/60 text-neutral-800 backdrop-blur-xl shadow-[0_6px_18px_-8px_rgba(74,124,89,0.15)]',
                    ].join(' ')}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {isThinking && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2"
              >
                <LiquidIcon icon={Bot} size="sm" tone="green" />
                <div className="flex items-center gap-2 rounded-[22px] border border-white/70 bg-white/60 px-4 py-2.5 backdrop-blur-xl shadow-[0_6px_18px_-8px_rgba(74,124,89,0.15)]">
                  <span className="text-xs text-neutral-500">XFarm AI is thinking</span>
                  <span className="flex items-center gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="h-1.5 w-1.5 rounded-full bg-green-500"
                        animate={{ y: [0, -5, 0] }}
                        transition={{
                          duration: 0.9,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: i * 0.18,
                        }}
                      />
                    ))}
                  </span>
                </div>
              </motion.div>
            )}
          </div>
        </GlassCard>
      </motion.div>

      {/* Fixed input area */}
      <div className="fixed inset-x-4 bottom-24 z-40 md:bottom-6">
        <div className="mx-auto flex max-w-3xl items-center gap-2 rounded-full border border-white/70 bg-white/60 px-3 py-2 shadow-[0_10px_36px_-8px_rgba(74,124,89,0.25)] backdrop-blur-xl">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask XFarm AI anything..."
            className="flex-1 bg-transparent px-3 py-2 text-sm text-neutral-800 placeholder:text-neutral-400 focus:outline-none"
          />
          <GlassButton
            variant="primary"
            size="md"
            icon={Send}
            onClick={handleSend}
            disabled={!input.trim() || isThinking}
            className="!px-4"
          >
            Send
          </GlassButton>
        </div>
      </div>
    </motion.section>
  );
}