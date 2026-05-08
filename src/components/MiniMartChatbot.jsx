
import React, { useState } from "react";
import "./Chatbot.css";

const MiniMartBot = () => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "👋 Welcome to Fresh Mini Mart! How can I help you today?"
    }
  ]);

  const botReplies = {
    hello: "👋 Hello! Welcome to Fresh Mini Mart.",
    hi: "😊 Hi there! What would you like today?",
    products:
      "🛒 We sell rice, sugar, cooking oil, milk, bread, snacks, and soft drinks.",
    prices: "💰 Tell me the product name to check the price.",
    delivery: "🚚 Yes, we offer same-day delivery.",
    payment: "💳 We accept M-Pesa, cash, and cards.",
    thanks: "🙏 You're welcome. Visit again!"
  };

  const sendMessage = () => {
    if (!message.trim()) return;

    const userMessage = {
      sender: "user",
      text: message
    };

    setMessages((prev) => [...prev, userMessage]);

    let botResponse =
      "🤖 Sorry, I did not understand that. Please ask about products, prices, or delivery.";

    Object.keys(botReplies).forEach((key) => {
      if (message.toLowerCase().includes(key)) {
        botResponse = botReplies[key];
      }
    });

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: botResponse
        }
      ]);
    }, 800);

    setMessage("");
  };

  return (
    <>
      {/* Floating Button */}
      <button
        className="chat-toggle-btn"
        onClick={() => setOpen(!open)}
      >
        💬
      </button>

      {/* Chatbot */}
      {open && (
        <div className="floating-chatbot">

          {/* Header */}
          <div className="chatbot-header">
            <div>
              <h2>MiniMartBot</h2>
              <p>Online • Ready to help</p>
            </div>

            <div className="online-dot"></div>
          </div>

          {/* Messages */}
          <div className="chatbot-body">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`message ${msg.sender}`}
              >
                <div className="message-bubble">
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="chatbot-footer">
            <input
              type="text"
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) =>
                e.key === "Enter" && sendMessage()
              }
            />

            <button onClick={sendMessage}>
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default MiniMartBot;