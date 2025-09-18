import React, { useState } from 'react';
import { VoiceChat } from '../components/VoiceChat';

export function ChatBot() {
  const [messages, setMessages] = useState([]);
  function onTranscript(t) {
    setMessages((m) => [...m, { role: 'user', content: t }]);
  }
  return (
    <section>
      <h2>Chat</h2>
      <VoiceChat onTranscript={onTranscript} />
      <ul>
        {messages.map((m, i) => (
          <li key={i}>{m.role}: {m.content}</li>
        ))}
      </ul>
    </section>
  );
}


