import React, { useEffect, useState } from 'react';
import API from '../api/axios';
import { theme } from '../styles/theme';

const formatMessage = (text) =>
  text.split('\n').map((line, index) => (
    <span key={`${line}-${index}`} style={{ display: 'block', marginBottom: index === text.split('\n').length - 1 ? 0 : '0.35rem' }}>
      {line || ' '}
    </span>
  ));

const AIChatWidget = ({ title = 'AI Assistant' }) => {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hi! I can help answer questions about UMS using your local Ollama model.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('Checking connection...');

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const response = await API.get('/chat/health');
        setStatus(response.data?.status === 'ok' ? 'Connected to Ollama' : 'Connected');
      } catch (error) {
        setStatus(error?.response?.data?.message || 'Ollama unavailable');
      }
    };

    checkHealth();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setMessages((prev) => [...prev, { role: 'user', content: userMessage }]);
    setInput('');
    setLoading(true);
    setStatus('Thinking...');

    try {
      const response = await API.post('/chat/chat', { message: userMessage });
      setMessages((prev) => [...prev, { role: 'assistant', content: response.data.reply || 'No response returned.' }]);
      setStatus(`Reply from ${response.data.model || 'Ollama'}`);
    } catch (error) {
      const detail = error?.response?.data?.details || error?.response?.data?.message || 'Request failed.';
      setMessages((prev) => [...prev, { role: 'assistant', content: `Sorry, I could not reach the local model. ${detail}` }]);
      setStatus('Connection failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: '#fff', borderRadius: theme.radius.lg, border: `1px solid ${theme.colors.border}`, boxShadow: theme.shadow.md, overflow: 'hidden', marginTop: '1rem' }}>
      <div style={{ padding: '1rem 1.1rem', background: theme.colors.bg, borderBottom: `1px solid ${theme.colors.border}` }}>
        <div style={{ fontWeight: 700, color: theme.colors.navy }}>{title}</div>
        <div style={{ fontSize: theme.font.sm, color: theme.colors.textMuted, marginTop: '0.25rem' }}>{status}</div>
      </div>

      <div style={{ padding: '0.95rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.7rem', maxHeight: '320px', overflowY: 'auto', background: '#fcfdff' }}>
        {messages.map((message, index) => (
          <div key={`${message.role}-${index}`} style={{ display: 'flex', justifyContent: message.role === 'user' ? 'flex-end' : 'flex-start' }}>
            <div
              style={{
                maxWidth: '88%',
                padding: '0.75rem 0.9rem',
                borderRadius: theme.radius.lg,
                background: message.role === 'user' ? theme.colors.primary : '#f8fafc',
                color: message.role === 'user' ? '#fff' : theme.colors.text,
                border: message.role === 'user' ? 'none' : `1px solid ${theme.colors.border}`,
                whiteSpace: 'pre-wrap',
                lineHeight: 1.55,
                boxShadow: theme.shadow.sm,
              }}
            >
              {formatMessage(message.content)}
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
            <div style={{ padding: '0.75rem 0.9rem', borderRadius: theme.radius.lg, background: '#f8fafc', color: theme.colors.textMuted, border: `1px solid ${theme.colors.border}` }}>
              Thinking...
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} style={{ padding: '0.9rem 1rem', borderTop: `1px solid ${theme.colors.border}`, display: 'flex', gap: '0.6rem', background: '#fff' }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask your local AI assistant..."
          style={{ flex: 1, padding: '0.72rem 0.8rem', borderRadius: theme.radius.md, border: `1px solid ${theme.colors.border}`, outline: 'none' }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{
            border: 'none',
            background: loading ? '#94a3b8' : theme.colors.primary,
            color: '#fff',
            padding: '0.72rem 0.95rem',
            borderRadius: theme.radius.md,
            cursor: loading ? 'not-allowed' : 'pointer',
            fontWeight: 600,
          }}
        >
          {loading ? '...' : 'Send'}
        </button>
      </form>
    </div>
  );
};

export default AIChatWidget;
