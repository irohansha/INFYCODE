import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Bot, Send, Sparkles, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import "./AIChatbot.css";

const quickActions = [
  "What courses do you offer?",
  "How can I contact support?",
  "Show trending programs",
];

function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [hasGreeted, setHasGreeted] = useState(false);
  const [showLauncherHint, setShowLauncherHint] = useState(true);
  const messagesEndRef = useRef(null);
  const chatWindowRef = useRef(null);
  const launcherRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleChat = () => {
    const willOpen = !isOpen;
    setIsOpen(willOpen);
    setShowLauncherHint(false);

    if (willOpen) {
      setMessages([]);
      setHasGreeted(false);
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    if (!isOpen || hasGreeted) {
      return undefined;
    }

    setIsTyping(true);
    const greetTimer = window.setTimeout(() => {
      setMessages([
        {
          id: 1,
          type: "bot",
          text: "Hi there. I am your Infycode assistant. I can help you explore courses, support options, and the key sections on this page.",
        },
      ]);
      setIsTyping(false);
      setHasGreeted(true);
    }, 900);

    return () => window.clearTimeout(greetTimer);
  }, [isOpen, hasGreeted]);

  useEffect(() => {
    const hintTimer = window.setTimeout(() => {
      setShowLauncherHint(false);
    }, 6000);

    return () => window.clearTimeout(hintTimer);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handleOutsideClose = (event) => {
      const target = event.target;
      if (chatWindowRef.current?.contains(target) || launcherRef.current?.contains(target)) {
        return;
      }

      setIsOpen(false);
    };

    const handleEscapeClose = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClose, true);
    window.addEventListener("keydown", handleEscapeClose);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClose, true);
      window.removeEventListener("keydown", handleEscapeClose);
    };
  }, [isOpen]);

  const getBotResponse = (userText) => {
    const lowerInput = userText.toLowerCase();

    if (lowerInput.includes("course") || lowerInput.includes("learn")) {
      return "Explore the Courses section from the header, or open the Trending and Popular pages to discover the fastest paths.";
    }

    if (lowerInput.includes("contact") || lowerInput.includes("help")) {
      return "You can reach the team through the Contact page, or I can help you navigate to the right section first.";
    }

    if (lowerInput.includes("trend") || lowerInput.includes("popular")) {
      return "The Trending and Popular course pages are great starting points if you want quick, high-demand recommendations.";
    }

    if (lowerInput.includes("train") || lowerInput.includes("corporate") || lowerInput.includes("institution")) {
      return "The Trainings menu includes Corporate and Institutional tracks for team-based learning journeys.";
    }

    return "I can help with that. Tell me the section you want, and I will point you in the right direction.";
  };

  const handleSend = (event) => {
    event.preventDefault();
    if (!inputValue.trim()) {
      return;
    }

    const userMessage = {
      id: Date.now(),
      type: "user",
      text: inputValue.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          type: "bot",
          text: getBotResponse(userMessage.text),
        },
      ]);
      setIsTyping(false);
    }, 1100);
  };

  const RobotIcon = () => (
    <svg viewBox="0 0 100 100" className="robot-svg" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="48" fill="#0c112b" />
      <path d="M50 90 L50 78 C25 78 20 65 20 48 Q20 30 50 30 Q80 30 80 48 Q80 65 75 78 L75 90 Z" fill="#f8fafc" />
      <rect x="25" y="44" width="50" height="26" rx="13" fill="#040921" />
      <circle cx="38" cy="57" r="5" fill="#22d3ee" className="robot-eye" />
      <circle cx="62" cy="57" r="5" fill="#22d3ee" className="robot-eye" />
      <line x1="50" y1="30" x2="50" y2="20" stroke="#f8fafc" strokeWidth="4" strokeLinecap="round" />
      <circle cx="50" cy="18" r="4" fill="#f8fafc" />
      <rect x="58" y="5" width="38" height="28" rx="14" fill="#22d3ee" className="hi-bubble-rect" />
      <path d="M 68 32 L 64 42 L 78 32 Z" fill="#22d3ee" className="hi-bubble-tail" />
      <text x="77" y="24" fontSize="13" fontWeight="900" textAnchor="middle" fill="#0c112b" fontFamily="'Inter', 'Arial', sans-serif">HI!</text>
    </svg>
  );

  return (
    <div className="ai-chatbot-container">
      <div className="ai-bot-wrapper">
        <AnimatePresence>
          {!isOpen && showLauncherHint ? (
            <motion.div
              className="ai-greeting-popup"
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
            >
              <p>Need help finding the right course or section? Ask the assistant.</p>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <motion.button
          ref={launcherRef}
          className={`ai-floating-btn ${isOpen ? "hidden" : ""}`}
          onClick={toggleChat}
          aria-label="Open AI Assistant"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.94 }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: isOpen ? 0 : 1, opacity: isOpen ? 0 : 1 }}
        >
          <span className="ai-launcher-ring" />
          <span className="ai-launcher-ring ai-launcher-ring-delay" />
          <span className="ai-launcher-badge">AI</span>
          <div className="ai-launcher-core">
            <RobotIcon />
          </div>
        </motion.button>
      </div>

      {typeof document !== "undefined"
        ? createPortal(
          <AnimatePresence>
            {isOpen ? (
              <>
                <motion.div
                  className="ai-chat-backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                />
                <motion.div
                  ref={chatWindowRef}
                  className="ai-chat-window open"
                  initial={{ opacity: 0, y: 18, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.97 }}
                >
                  <div className="ai-chat-header">
                    <div className="ai-chat-header-info">
                      <div className="ai-avatar">
                        <Bot size={20} color="#0ea5e9" />
                      </div>
                      <div>
                        <h3>Infycode Assistant</h3>
                        <span className="ai-status">Online now</span>
                      </div>
                    </div>
                    <button className="ai-close-btn" onClick={toggleChat} aria-label="Close Chat">
                      <X size={18} />
                    </button>
                  </div>

                  <div className="ai-chat-intro-band">
                    <Sparkles size={16} />
                    <span>Course guidance, support help, and quick navigation tips</span>
                  </div>

                  <div className="ai-chat-messages">
                    {messages.length === 0 && !isTyping ? (
                      <div className="ai-chat-welcome">
                        <Sparkles className="sparkle-icon" size={24} />
                        <p>Welcome. Ask anything about this page, the course catalog, or how to get support.</p>
                      </div>
                    ) : null}

                    {messages.map((message) => (
                      <div key={message.id} className={`ai-message-wrapper ${message.type}`}>
                        <div className="ai-message">{message.text}</div>
                      </div>
                    ))}

                    {isTyping ? (
                      <div className="ai-message-wrapper bot">
                        <div className="ai-message typing">
                          <div className="dot"></div>
                          <div className="dot"></div>
                          <div className="dot"></div>
                        </div>
                      </div>
                    ) : null}

                    <div ref={messagesEndRef} />
                  </div>

                  <div className="ai-suggestions">
                    {quickActions.map((item) => (
                      <button key={item} onClick={() => setInputValue(item)}>{item}</button>
                    ))}
                  </div>

                  <form className="ai-chat-input-area" onSubmit={handleSend}>
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(event) => setInputValue(event.target.value)}
                      placeholder="Ask about courses, sections, or support"
                      aria-label="Chat input"
                    />
                    <button type="submit" disabled={!inputValue.trim()} className="ai-send-btn">
                      <Send size={16} />
                    </button>
                  </form>
                </motion.div>
              </>
            ) : null}
          </AnimatePresence>,
          document.body,
        )
        : null}
    </div>
  );
}

export default AIChatbot;
