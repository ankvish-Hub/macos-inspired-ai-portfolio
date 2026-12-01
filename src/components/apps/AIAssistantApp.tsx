import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiSend,
  FiMic,
  FiUser,
  FiCpu,
} from 'react-icons/fi';
import { useAppStore } from '@/store';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

const suggestions = [
  'Who are you?',
  'Tell me about your projects',
  'What technologies do you know?',
  'Why should I hire you?',
  'Why is there a gap in your resume?',
  'Show your resume',
  'How can I contact you?',
];

const API_URL =
  import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

export function AIAssistantApp({ id: _id }: { id: string }) {
  const { theme } = useAppStore();
  const isDark = theme === 'dark';

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        "Hello! 👋 I'm Ankit's AI Assistant. I can answer questions about Ankit Vishwakarma's skills, projects, experience and resume.",
      timestamp: Date.now(),
    },
  ]);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth',
    });
  }, [messages, isTyping]);

  const sendMessage = async (text: string) => {
    const question = text.trim();

    if (!question || isTyping) return;

    const now = Date.now();

    const userMessage: Message = {
      id: `user-${now}`,
      role: 'user',
      content: question,
      timestamp: now,
    };

    const assistantId = `assistant-${now + 1}`;

    const assistantMessage: Message = {
      id: assistantId,
      role: 'assistant',
      content: '',
      timestamp: now + 1,
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
      assistantMessage,
    ]);

    setInput('');
    setIsTyping(true);

    try {
      const response = await fetch(
        `${API_URL}/chat/stream`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            question,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(
          `Request failed: ${response.status}`
        );
      }

      if (!response.body) {
        throw new Error('Streaming is not supported.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      let answer = '';

      while (true) {
        const { value, done } = await reader.read();

        if (done) break;

        const chunk = decoder.decode(value, {
          stream: true,
        });

        answer += chunk;

        setMessages((prev) =>
          prev.map((message) =>
            message.id === assistantId
              ? {
                  ...message,
                  content: answer,
                }
              : message
          )
        );
      }

      const finalChunk = decoder.decode();

      if (finalChunk) {
        answer += finalChunk;

        setMessages((prev) =>
          prev.map((message) =>
            message.id === assistantId
              ? {
                  ...message,
                  content: answer,
                }
              : message
          )
        );
      }
    } catch (error) {
      console.error('AI Assistant error:', error);

      setMessages((prev) =>
        prev.map((message) =>
          message.id === assistantId
            ? {
                ...message,
                content:
                  'Sorry, I could not connect to the AI assistant.',
              }
            : message
        )
      );
    } finally {
      setIsTyping(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const renderContent = (content: string) => {
    return content.split('\n').map((line, index) => {
      const html = line
        .replace(
          /\*\*(.*?)\*\*/g,
          '<strong>$1</strong>'
        )
        .replace(
          /`(.*?)`/g,
          '<code class="px-1.5 py-0.5 rounded bg-black/10 text-xs">$1</code>'
        );

      if (line.trim() === '') {
        return (
          <div
            key={index}
            className="h-2"
          />
        );
      }

      if (
        line.startsWith('•') ||
        line.startsWith('-')
      ) {
        return (
          <div
            key={index}
            className="flex gap-2"
          >
            <span className="text-blue-500">•</span>

            <span
              dangerouslySetInnerHTML={{
                __html: html.slice(1).trim(),
              }}
            />
          </div>
        );
      }

      return (
        <p
          key={index}
          dangerouslySetInnerHTML={{
            __html: html,
          }}
        />
      );
    });
  };

  return (
    <div
      className={`h-full flex flex-col ${
        isDark
          ? 'bg-[#1e1e1e] text-white'
          : 'bg-[#f5f5f7] text-gray-900'
      }`}
    >
      {/* Messages */}

      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
        <AnimatePresence initial={false}>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{
                opacity: 0,
                y: 8,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.2,
              }}
              className={`flex gap-3 ${
                message.role === 'user'
                  ? 'flex-row-reverse'
                  : ''
              }`}
            >
              {/* Avatar */}

              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  message.role === 'assistant'
                    ? isDark
                      ? 'bg-white/10'
                      : 'bg-white'
                    : 'bg-blue-500'
                }`}
              >
                {message.role === 'assistant' ? (
                  <FiCpu
                    className={`w-4 h-4 ${
                      isDark
                        ? 'text-white/70'
                        : 'text-gray-600'
                    }`}
                  />
                ) : (
                  <FiUser className="w-4 h-4 text-white" />
                )}
              </div>

              {/* Message */}

              <div
                className={`max-w-[78%] ${
                  message.role === 'user'
                    ? 'text-right'
                    : ''
                }`}
              >
                <div
                  className={`inline-block text-left px-4 py-3 text-sm leading-relaxed ${
                    message.role === 'assistant'
                      ? isDark
                        ? 'bg-white/[0.07] text-white/85'
                        : 'bg-white text-gray-700 shadow-sm'
                      : 'bg-blue-500 text-white'
                  } ${
                    message.role === 'user'
                      ? 'rounded-2xl rounded-br-md'
                      : 'rounded-2xl rounded-bl-md'
                  }`}
                >
                  {message.content
                    ? renderContent(message.content)
                    : (
                      <span className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                        <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse [animation-delay:150ms]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse [animation-delay:300ms]" />
                      </span>
                    )}
                </div>

                <div
                  className={`text-[10px] mt-1 px-1 ${
                    isDark
                      ? 'text-white/25'
                      : 'text-gray-400'
                  } ${
                    message.role === 'user'
                      ? 'text-right'
                      : 'text-left'
                  }`}
                >
                  {new Date(
                    message.timestamp
                  ).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        <div ref={messagesEndRef} />
      </div>

      {/* Suggestions */}

      {messages.length === 1 && (
        <div className="px-5 pb-3">
          <div className="flex flex-wrap gap-2">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() =>
                  sendMessage(suggestion)
                }
                className={`px-3 py-1.5 rounded-lg text-xs border transition-colors ${
                  isDark
                    ? 'border-white/10 text-white/50 hover:bg-white/10 hover:text-white/80'
                    : 'border-black/10 text-gray-500 hover:bg-white hover:text-gray-800'
                }`}
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}

      <div
        className={`px-4 py-3 border-t ${
          isDark
            ? 'border-white/10'
            : 'border-black/10'
        }`}
      >
        <div
          className={`flex items-center gap-2 px-2 py-1.5 rounded-xl border ${
            isDark
              ? 'bg-white/[0.04] border-white/10'
              : 'bg-white border-black/10'
          }`}
        >
          <button
            type="button"
            className={`p-2 rounded-lg ${
              isDark
                ? 'text-white/35 hover:bg-white/10'
                : 'text-gray-400 hover:bg-black/5'
            }`}
            aria-label="Voice input"
          >
            <FiMic className="w-4 h-4" />
          </button>

          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) =>
              setInput(e.target.value)
            }
            onKeyDown={handleKeyDown}
            placeholder="Ask about Ankit..."
            disabled={isTyping}
            autoComplete="off"
            spellCheck={false}
            className={`flex-1 bg-transparent outline-none text-sm ${
              isDark
                ? 'text-white placeholder:text-white/25'
                : 'text-gray-800 placeholder:text-gray-400'
            }`}
            aria-label="Message input"
          />

          <motion.button
            type="button"
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || isTyping}
            whileTap={{ scale: 0.95 }}
            className={`p-2 rounded-lg transition-colors ${
              input.trim() && !isTyping
                ? 'bg-blue-500 text-white'
                : isDark
                  ? 'text-white/20'
                  : 'text-gray-300'
            }`}
            aria-label="Send message"
          >
            <FiSend className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}