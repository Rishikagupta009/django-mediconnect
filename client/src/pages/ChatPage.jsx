import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';

export default function ChatPage() {
  const { roomId } = useParams();
  const { user, token } = useAuth();
  const [rooms, setRooms] = useState([]);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [connected, setConnected] = useState(false);
  const wsRef = useRef(null);
  const messagesEndRef = useRef(null);

  // Fetch chat rooms
  useEffect(() => {
    async function fetchRooms() {
      try {
        const res = await api.get('/chat-rooms/');
        setRooms(res.data.results || res.data || []);
      } catch (err) {
        console.error('Failed to fetch chat rooms:', err);
      }
    }
    fetchRooms();
  }, []);

  // Connect WebSocket when a room is selected
  useEffect(() => {
    if (!roomId || !token) return;

    const wsUrl = `ws://localhost:8000/ws/chat/${roomId}/?token=${token}`;
    const ws = new WebSocket(wsUrl);
    wsRef.current = ws;

    ws.onopen = () => setConnected(true);
    ws.onclose = () => setConnected(false);
    ws.onerror = () => setConnected(false);

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === 'history') {
        setMessages(data.messages || []);
      } else if (data.type === 'message') {
        setMessages((prev) => [...prev, data]);
      }
    };

    return () => {
      ws.close();
    };
  }, [roomId, token]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  function handleSend(e) {
    e.preventDefault();
    if (!input.trim() || !wsRef.current) return;
    wsRef.current.send(JSON.stringify({ message: input.trim() }));
    setInput('');
  }

  // Room list view
  if (!roomId) {
    return (
      <div className="page">
        <div className="page-header">
          <h1>💬 Chat</h1>
          <p>Connect with your doctors in real-time</p>
        </div>

        {rooms.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
            <p style={{ fontSize: '2rem', marginBottom: '.5rem' }}>💬</p>
            <p style={{ color: 'var(--text-muted)' }}>No chat rooms yet. Book an appointment to start chatting.</p>
          </div>
        ) : (
          <div className="grid grid-2">
            {rooms.map((room) => (
              <a key={room.id} href={`/chat/${room.id}`} className="card" style={{ textDecoration: 'none', color: 'var(--text)' }}>
                <h3 style={{ fontWeight: 600 }}>{room.name || `Room #${room.id}`}</h3>
                <p style={{ fontSize: '.8125rem', color: 'var(--text-muted)' }}>Click to open chat</p>
              </a>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Chat view
  return (
    <div className="page" style={{ padding: 0, maxWidth: '100%' }}>
      <div className="chat-container">
        {/* Header */}
        <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '1.0625rem', fontWeight: 700 }}>Room #{roomId}</h2>
          </div>
          <span className={`badge ${connected ? 'badge-success' : 'badge-danger'}`}>
            {connected ? '● Connected' : '● Disconnected'}
          </span>
        </div>

        {/* Messages */}
        <div className="chat-messages">
          {messages.map((msg, i) => (
            <div key={i} className={`chat-msg ${msg.sender === user?.email ? 'self' : 'other'}`}>
              <div>{msg.message}</div>
              <div className="meta">
                {msg.sender !== user?.email && <span>{msg.sender} · </span>}
                {msg.timestamp && new Date(msg.timestamp).toLocaleTimeString()}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input bar */}
        <form className="chat-input-bar" onSubmit={handleSend}>
          <input
            className="input"
            type="text"
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            autoFocus
          />
          <button className="btn btn-primary" type="submit" disabled={!connected}>
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
