import React, { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import Navbar from '../components/Navbar';
import { theme } from '../styles/theme';

const ChatPage = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hello! I can help with UMS questions. Ask me anything and I will try to answer using your local Ollama model.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('Checking Ollama connection...');

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const response = await API.get('/chat/health');
        setStatus(response.data?.status === 'ok' ? 'Ollama is reachable.' : 'Ollama is available but no model was detected.');
      } catch (error) {
        setStatus(error?.response?.data?.message || 'Unable to reach Ollama at localhost:11434.');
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
    setStatus('Generating response...');

    try {
      const response = await API.post('/chat/chat', { message: userMessage });
      setMessages((prev) => [...prev, { role: 'assistant', content: response.data.reply || 'No reply returned.' }]);
      setStatus(`Reply from ${response.data.model || 'Ollama'}`);
    } catch (error) {
      const detail = error?.response?.data?.details || error?.response?.data?.message || 'Request failed.';
      setMessages((prev) => [...prev, { role: 'assistant', content: `Sorry, I could not reach the local model. ${detail}` }]);
      setStatus('Unable to reach Ollama.');
    } finally {
      setLoading(false);
    }
  };

  const pageTitle = useMemo(() => `Chat Assistant · ${user?.name || 'User'}`, [user]);

  return (
    <div style={{ minHeight: '100vh', background: theme.colors.bg }}>
      <Navbar />
      <div style={{ maxWidth: '960px', margin: '0 auto', padding: '2rem 1rem 3rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div>
            <h2 style={{ margin: 0, color: theme.colors.navy }}>Local AI Assistant</h2>
            <p style={{ margin: '0.35rem 0 0', color: theme.colors.textMuted }}>{pageTitle}</p>
          </div>
          <div style={{ padding: '0.5rem 0.8rem', borderRadius: theme.radius.full, background: theme.colors.primarySoft, color: theme.colors.primaryDark, fontSize: theme.font.sm }}>
            {status}
          </div>
        </div>

        <div style={{ background: '#fff', borderRadius: theme.radius.lg, boxShadow: theme.shadow.md, border: `1px solid ${theme.colors.border}`, overflow: 'hidden' }}>
          <div style={{ padding: '1rem 1.25rem', borderBottom: `1px solid ${theme.colors.border}`, background: theme.colors.bg }}>
            <strong>Ask your local Ollama model</strong>
            <div style={{ color: theme.colors.textMuted, fontSize: theme.font.sm, marginTop: '0.3rem' }}>
              Backend endpoint: http://localhost:11434
            </div>
          </div>

          <div style={{ minHeight: '420px', padding: '1rem 1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {messages.map((message, index) => (
              <div key={`${message.role}-${index}`} style={{ display: 'flex', justifyContent: message.role === 'user' ? 'flex-end' : 'flex-start' }}>
                <div style={{ maxWidth: '80%', padding: '0.8rem 0.95rem', borderRadius: theme.radius.lg, background: message.role === 'user' ? theme.colors.primary : theme.colors.bg, color: message.role === 'user' ? '#fff' : theme.colors.text }}>
                  {message.content}
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                <div style={{ padding: '0.8rem 0.95rem', borderRadius: theme.radius.lg, background: theme.colors.bg, color: theme.colors.textMuted }}>
                  Thinking...
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} style={{ padding: '1rem 1.25rem', borderTop: `1px solid ${theme.colors.border}`, display: 'flex', gap: '0.75rem' }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question here..."
              style={{ flex: 1, border: `1px solid ${theme.colors.border}`, borderRadius: theme.radius.md, padding: '0.8rem 0.9rem', fontSize: theme.font.md }}
            />
            <button type="submit" disabled={loading} style={{ padding: '0.8rem 1rem', borderRadius: theme.radius.md, border: 'none', background: theme.colors.primary, color: '#fff', cursor: loading ? 'not-allowed' : 'pointer' }}>
              {loading ? 'Sending...' : 'Send'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
