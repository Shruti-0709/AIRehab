import React, { useState } from 'react';
import Navbar from './Navbar';
import './ChatNow.css';

const ChatNow = () => {
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState([]);

  const handleSend = () => {
    if (prompt.trim() !== '') {
      const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      const userMsg = {
        text: prompt,
        sender: 'user',
        timestamp: time,
      };

      const aiMsg = {
        text: `This is a helpful response to: "${prompt}"`,
        sender: 'ai',
        timestamp: time,
      };

      setMessages([...messages, userMsg, aiMsg]);
      setPrompt('');
    }
  };

  return (
    <div className="chatnow-container">
      <h2 className="chatnow-title">
        <span role="img" aria-label="council">💬</span> Council
      </h2>

      <div className="chatnow-messages">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`chatnow-message ${msg.sender}`}
          >
            <div className="chatnow-avatar">
              {msg.sender === 'user' ? '🧑' : '🤖'}
            </div>
            <div className="chatnow-bubble">
              <div className="chatnow-text">{msg.text}</div>
              <div className="chatnow-time">{msg.timestamp}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="chatnow-input-section">
        <input
          type="text"
          placeholder="Type your message..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
};

export default ChatNow;
