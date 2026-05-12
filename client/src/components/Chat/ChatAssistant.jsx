import { useState, useRef, useEffect } from 'react';
import { ChatIcon, CloseIcon, SendIcon, SparkleIcon } from '../UI/Icons';
import { api } from '../../services/api';

const WELCOME = {
  role: 'assistant',
  content: "Hi! I'm FixIt's AI assistant. Spotted an infrastructure issue? Tell me what you see and I'll help you report it quickly. 👋",
  isWelcome: true
};

export default function ChatAssistant() {
  const [open, setOpen]       = useState(false);
  const [msgs, setMsgs]       = useState([WELCOME]);
  const [input, setInput]     = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef             = useRef(null);
  const inputRef              = useRef(null);

  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
      inputRef.current?.focus();
    }
  }, [msgs, open]);

  async function send() {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg = { role: 'user', content: text };
    setMsgs(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const history = [...msgs, userMsg]
        .filter(m => !m.isWelcome)
        .map(({ role, content }) => ({ role, content }));
      const { reply } = await api.ai.chat(history);
      setMsgs(prev => [...prev, { role: 'assistant', content: reply }]);
    } catch {
      setMsgs(prev => [...prev, { role: 'assistant', content: "Sorry, I'm having trouble connecting right now. Please try again in a moment." }]);
    } finally {
      setLoading(false);
    }
  }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }

  return (
    <>
      {open && (
        <div className="chat-panel" role="dialog" aria-label="AI Assistant">
          <div className="chat-head">
            <div className="chat-head__info">
              <span className="chat-head__title">AI Assistant</span>
              <span className="chat-head__sub">● Online</span>
            </div>
            <button className="btn btn--ghost" onClick={() => setOpen(false)} aria-label="Close chat">
              <CloseIcon />
            </button>
          </div>

          <div className="chat-msgs" role="log" aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={`cmsg cmsg--${m.role}`}>
                <div className="cmsg__bubble">{m.content}</div>
              </div>
            ))}
            {loading && (
              <div className="cmsg cmsg--assistant">
                <div className="chat-typing">
                  <span className="chat-typing__dot"/>
                  <span className="chat-typing__dot"/>
                  <span className="chat-typing__dot"/>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="chat-input-row">
            <textarea
              ref={inputRef}
              className="chat-input input"
              placeholder="Describe the issue…"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              rows={1}
              aria-label="Message"
            />
            <button
              className="chat-send"
              onClick={send}
              disabled={!input.trim() || loading}
              aria-label="Send message"
            >
              <SendIcon />
            </button>
          </div>
        </div>
      )}

      <button
        className="chat-fab"
        onClick={() => setOpen(o => !o)}
        aria-label={open ? 'Close AI assistant' : 'Open AI assistant'}
        aria-expanded={open}
      >
        {open ? <CloseIcon /> : <SparkleIcon />}
      </button>
    </>
  );
}
