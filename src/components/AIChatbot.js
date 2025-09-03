import React, { useState, useRef, useEffect } from 'react';
import './AIChatbot.css';
import { t, getCurrentLang } from '../i18n';

// Add a mapping for the user's name in different languages
const USER_NAME = {
  en: 'Kishan B M',
  kn: 'ಕಿಶನ್ ಬಿ ಎಂ',
};

const BOT_WELCOME = {
  text: "Hello there! I am your personal farming assistant. How can I help you today? You can ask me anything about farming practices, products, or even upload a picture of a plant to identify a disease.",
  sender: "bot",
  timestamp: new Date(),
};


export default function AIChatbot() {
  const lang = getCurrentLang();
  const [messages, setMessages] = useState([{ ...BOT_WELCOME }]);
  const [input, setInput] = useState('');
  const [file, setFile] = useState(null);
  const [isBotTyping, setIsBotTyping] = useState(false);
  const [imageViewer, setImageViewer] = useState(null);
  const [chats, setChats] = useState([
    { id: 1, title: 'Welcome', messages: [{ ...BOT_WELCOME }] },
  ]);
  const [activeChatId, setActiveChatId] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const chatEndRef = useRef();
  const chatAreaRef = useRef();
  const lastMessageRef = useRef(null);

  // Get current chat
  const currentChat = chats.find(c => c.id === activeChatId);

  // Scroll to bottom on new message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentChat?.messages, isBotTyping]);

  // Scroll last message into view
  useEffect(() => {
    if (lastMessageRef.current) {
      lastMessageRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [currentChat.messages]);

  // --- Chat sending logic ---
  const sendMessage = async () => {
  if (!input.trim() && !file) return;
  const userMsg = {
    text: input,
    file: file ? URL.createObjectURL(file) : null,
    sender: "user",
    timestamp: new Date(),
  };
  setInput('');
  setFile(null);
  setIsBotTyping(true);

  setChats(prevChats => prevChats.map(chat =>
    chat.id === activeChatId
      ? { ...chat, messages: [...chat.messages, userMsg] }
      : chat
  ));

  try {
    let botText = "Sorry, no response from AI.";
    const formData = new FormData();
    formData.append('message', input);
    if (file) {
      formData.append('file', file); // Always use 'file' as the field name
    }
    const response = await fetch('http://localhost:5000/api/chatbot', {
      method: 'POST',
      body: formData,
    });
    const data = await response.json();
    botText = data.answer || botText;

    setChats(prevChats => prevChats.map(chat => {
      if (chat.id !== activeChatId) return chat;
      const lastMsg = chat.messages[chat.messages.length - 1];
      if (!lastMsg || lastMsg.sender !== 'user') return chat;
      return {
        ...chat,
        messages: [
          ...chat.messages,
          {
            text: botText,
            sender: "bot",
            timestamp: new Date(),
          },
        ],
      };
    }));
  } catch (err) {
    setChats(prevChats => prevChats.map(chat => {
      if (chat.id !== activeChatId) return chat;
      return {
        ...chat,
        messages: [
          ...chat.messages,
          {
            text: "Sorry, there was an error connecting to the AI service.",
            sender: "bot",
            timestamp: new Date(),
          },
        ],
      };
    }));
  }
  setIsBotTyping(false);
};

  // Handle file upload
  const handleFileChange = (e) => {
    if (e.target.files[0]) setFile(e.target.files[0]);
  };

  // Format timestamp
  const formatTime = (date) => {
    const d = new Date(date);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  // New chat
  const handleNewChat = () => {
    const newId = chats.length ? Math.max(...chats.map(c => c.id)) + 1 : 1;
    const newChat = {
      id: newId,
      title: `Chat ${newId}`,
      messages: [{ ...BOT_WELCOME }],
    };
    setChats([newChat, ...chats]);
    setActiveChatId(newId);
  };

  // Sidebar: delete chat
  const handleDeleteChat = (id) => {
    let filtered = chats.filter(chat => chat.id !== id);
    if (!filtered.length) {
      // Always keep at least one chat
      filtered = [{ id: 1, title: 'Welcome', messages: [{ ...BOT_WELCOME }] }];
    }
    setChats(filtered);
    setActiveChatId(filtered[0].id);
  };

  return (
  <div className="ai-chatgpt-root" style={{
    height: 'calc(100vh - 52px)',
    minHeight: 0,
    maxHeight: 'calc(100vh - 52px)',
    overflow: 'hidden',
    display: 'flex',
    width: '100vw',
    position: 'relative',
    background: '#f7f7f8',
  }}>
      {/* Collapsible Sidebar */}
  <aside className={`ai-chatgpt-sidebar${sidebarOpen ? ' open' : ' collapsed'}`} style={{
    height: 'calc(100vh - 52px)',
    position: 'relative',
    background: '#fff',
    color: '#222',
    borderRight: '1.5px solid #e0e0e0',
    boxShadow: sidebarOpen ? '2px 0 8px rgba(0,0,0,0.08)' : 'none',
    transition: 'width 0.18s cubic-bezier(.4,0,.2,1)',
    zIndex: 10,
    top: 0
  }}>
        {/* Hamburger icon (always visible when collapsed) */}
        {/* Collapsed sidebar: only profile and plus icons, vertically centered */}
{!sidebarOpen && (
  <div style={{
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '18px 0'
  }}>
    {/* Plus icon at the top */}
    <button
      className="ai-chatgpt-hamburger"
      aria-label="Open sidebar"
      onClick={() => setSidebarOpen(true)}
    >
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="14" stroke="#222" strokeWidth="2" fill="none" />
        <line x1="16" y1="10" x2="16" y2="22" stroke="#222" strokeWidth="2" strokeLinecap="round" />
        <line x1="10" y1="16" x2="22" y2="16" stroke="#222" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </button>
    <div />
    {/* Profile icon at the bottom, moved further up */}
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 32 }}>
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="16" fill="#222" fillOpacity="0.08" />
        <circle cx="16" cy="13" r="8" fill="#222" fillOpacity="0.18" />
        <ellipse cx="16" cy="25" rx="10" ry="6" fill="#222" fillOpacity="0.18" />
      </svg>
    </div>
  </div>
)}
        {/* Sidebar content (only visible when open) */}
        {sidebarOpen && (
          <>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 12px 0 18px' }}>
              <span style={{ fontWeight: 700, fontSize: 20, color: '#222' }}>{t('AI Chat')}</span>
              <button
                className="ai-chatgpt-hamburger"
                aria-label="Close sidebar"
                onClick={() => setSidebarOpen(false)}
                style={{ background: 'none', border: 'none', color: '#222', fontSize: 28, cursor: 'pointer', marginLeft: 8, boxShadow: 'none', borderRadius: 0, padding: 0 }}
              >
                <span style={{ background: 'none' }}>&times;</span>
              </button>
            </div>
            <button
      className="ai-chatgpt-newchat"
      style={{
        color: '#222',
        background: '#f7f7f8',
        border: '1.5px solid #e0e0e0',
        borderRadius: 14,
        margin: '22px 18px 0 18px',
        padding: '16px 0',
        width: 'calc(100% - 36px)',
        fontWeight: 700,
        fontSize: 18,
        boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
        cursor: 'pointer',
        transition: 'background 0.13s, border 0.13s',
        display: 'block',
        textAlign: 'center',
      }}
      onClick={() => {
        const newId = chats.length ? Math.max(...chats.map(c => c.id)) + 1 : 1;
        const newChat = {
          id: newId,
          title: `Chat ${newId}`,
          messages: [{ ...BOT_WELCOME }],
        };
        setChats([newChat, ...chats]);
        setActiveChatId(newId);
      }}
    >
      {t('New Chat')}
    </button>
    {/* Chat list below New Chat button */}
  <div className="ai-chatgpt-history-list" style={{ flex: 1, overflowY: 'auto', maxHeight: 'calc(100vh - 260px)', marginTop: 18 }}>
      {chats.map(chat => (
        <div
          key={chat.id}
          className={`ai-chatgpt-history-item${chat.id === activeChatId ? ' active' : ''}`}
          onClick={() => setActiveChatId(chat.id)}
          style={{ color: '#222', border: chat.id === activeChatId ? '1.5px solid #257341' : '1.5px solid transparent', background: chat.id === activeChatId ? '#eaf7ea' : 'none', borderRadius: 10, margin: '0 10px 8px 10px', padding: '10px 12px', cursor: 'pointer', fontWeight: 600 }}
        >
          <span className="ai-chatgpt-history-title" title={chat.title} contentEditable={false}>
            {chat.title}
          </span>
        </div>
      ))}
    </div>
  <div className="ai-chatgpt-sidebar-bottom" style={{ background: '#fff', borderTop: '1px solid #e0e0e0', position: 'absolute', bottom: 0, left: 0, width: '100%' }}>
      <div className="ai-chatgpt-sidebar-user">
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="16" fill="#222" fillOpacity="0.08" />
          <circle cx="16" cy="13" r="6" fill="#222" fillOpacity="0.18" />
          <ellipse cx="16" cy="25" rx="8" ry="5" fill="#222" fillOpacity="0.18" />
        </svg>
  <span style={{ marginLeft: 8, color: '#222', fontWeight: 600 }}>{USER_NAME[lang] || USER_NAME.en}</span>
      </div>
    </div>
  </>
)}
      </aside>
      {/* Chat Area */}
  <main className="ai-chatgpt-chatarea" style={{
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
    height: '100%',
    minHeight: 0,
    maxHeight: '100%',
    background: 'none',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  }}>
  <div style={{
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    minHeight: 0,
  }}>
          <div className="ai-chatgpt-chatbox" style={{
            width: '900px',
            maxWidth: '98vw',
            height: '90vh',
            minHeight: 500,
            background: '#fff',
            borderRadius: 18,
            boxShadow: '0 4px 32px rgba(0,0,0,0.10)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            alignItems: 'center',
            position: 'relative',
            overflow: 'hidden',
            minHeight: 0,
          }}>
            <div className="ai-chatgpt-messages" style={{
              flex: 1,
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              alignItems: 'center',
              overflowY: 'auto',
              padding: '36px 0 18px 0',
              background: 'none',
              minHeight: 0,
              maxHeight: '100%',
              scrollbarWidth: 'thin',
              msOverflowStyle: 'auto',
              overscrollBehavior: 'contain',
              position: 'relative',
              zIndex: 2,
            }}>
          {/* Centered welcome for new chat, Gemini style */}
          {currentChat && currentChat.messages.length === 1 && currentChat.messages[0].sender === 'bot' && (
            <div style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'absolute',
              top: 0,
              left: 0,
              zIndex: 1,
              pointerEvents: 'none',
            }}>
              <div style={{
                background: '#fff',
                borderRadius: 18,
                boxShadow: '0 4px 32px rgba(0,0,0,0.10)',
                padding: '36px 48px',
                fontWeight: 800,
                fontSize: 32,
                color: '#257341',
                textAlign: 'center',
                opacity: 0.96,
                maxWidth: 500,
              }}>
                {t('Welcome, {{name}}').replace('{{name}}', USER_NAME[lang] || USER_NAME.en)}
              </div>
            </div>
          )}
          {/* Show the bot welcome message at the top if no user messages yet (for accessibility) */}
          {currentChat && currentChat.messages.length === 1 && currentChat.messages[0].sender === 'bot' && (
            <div style={{ height: 0, overflow: 'hidden' }}>
              <div className="ai-chatbot-msg bot" style={{ width: '100%', maxWidth: 800 }}>
                <div className="ai-chatbot-msg-text" style={{ color: '#222', background: 'none', fontWeight: 500, fontSize: 16, padding: '14px 20px', borderRadius: 18, margin: '0 auto', textAlign: 'left' }}>
                  {currentChat.messages[0].text}
                </div>
              </div>
            </div>
          )}
          {/* Render all user/bot messages except the welcome message if conversation started */}
          {currentChat && currentChat.messages.length > 1 && currentChat.messages
            .filter((msg, idx) => !(idx === 0 && msg.sender === 'bot'))
            .map((msg, idx) => (
              <div
                key={idx}
                className={`ai-chatbot-msg ${msg.sender === 'user' ? 'user' : 'bot'}`}
                style={{
                  background: 'none',
                  boxShadow: 'none',
                  borderRadius: 0,
                  padding: 0,
                  margin: 0,
                  alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                  width: '100%',
                  maxWidth: 800,
                }}
                ref={idx === currentChat.messages.length - 1 ? lastMessageRef : null}
              >
                {msg.file && (
                  <img
                    src={msg.file}
                    alt="upload"
                    className="ai-chatbot-img-thumb"
                    style={{ cursor: 'pointer', maxWidth: 120, maxHeight: 120, borderRadius: 8, border: '1.5px solid #e0e0e0', marginBottom: 6 }}
                    onClick={() => setImageViewer(msg.file)}
                  />
                )}
                <div className="ai-chatbot-msg-text" style={{
                  background: msg.sender === 'user' && msg.text ? '#e6f4ea' : 'none',
                  color: '#222',
                  borderRadius: msg.sender === 'user' && msg.text ? 18 : 0,
                  boxShadow: 'none',
                  padding: '14px 20px',
                  fontWeight: 500,
                  fontSize: 16,
                  maxWidth: '80%',
                  minWidth: 80,
                  margin: msg.sender === 'user' ? '0 0 0 auto' : '0',
                  textAlign: 'left',
                }}>{msg.text}</div>
                <div className="ai-chatbot-msg-time">{formatTime(msg.timestamp)}</div>
              </div>
            ))}
          {isBotTyping && (
            <div className="ai-chatbot-msg bot">
              <div className="ai-chatbot-typing">
                <span></span><span></span><span></span>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>
            {/* Input Bar at the very bottom of the chat box */}
            <div className="ai-chatgpt-inputbar" style={{
              width: '100%',
              maxWidth: 800,
              margin: 0,
              borderRadius: '0 0 18px 18px',
              boxShadow: 'none',
              background: '#fff',
              borderTop: '1px solid #e0e0e0',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              position: 'static',
              padding: '18px 24px',
              zIndex: 2,
            }}>
              <label className="ai-chatbot-upload-btn" style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', marginRight: 8, height: 40 }}>
                <input
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={handleFileChange}
                />
                <svg width="28" height="28" viewBox="0 0 32 32" fill="none" style={{ verticalAlign: 'middle' }}>
                  <circle cx="16" cy="16" r="14" stroke="#257341" strokeWidth="2" fill="none" />
                  <line x1="16" y1="10" x2="16" y2="22" stroke="#257341" strokeWidth="2" strokeLinecap="round" />
                  <line x1="10" y1="16" x2="22" y2="16" stroke="#257341" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </label>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'stretch', position: 'relative' }}>
                {file && (
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
                    <img
                      src={URL.createObjectURL(file)}
                      alt="preview"
                      style={{ width: 56, height: 56, objectFit: 'cover', borderRadius: 8, border: '1.5px solid #e0e0e0', cursor: 'pointer', marginRight: 8 }}
                      onClick={() => setImageViewer(URL.createObjectURL(file))}
                    />
                    <button onClick={() => setFile(null)} style={{ background: 'none', border: 'none', color: '#888', fontSize: 18, cursor: 'pointer', marginLeft: -18, marginTop: -18, position: 'absolute', right: 0, top: 0 }}>&times;</button>
                  </div>
                )}
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <textarea
                    className="ai-chatbot-input"
                    placeholder={t('Type your question here...')}
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    rows={1}
                    onKeyDown={e => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        sendMessage();
                      }
                    }}
                    style={{ background: '#f7f7f8', minHeight: 40, alignItems: 'center', display: 'flex', resize: 'none', width: '100%' }}
                  />
                  <button
                    type="button"
                    style={{
                      position: 'absolute',
                      right: 8,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: 0,
                      display: 'flex',
                      alignItems: 'center',
                      zIndex: 3
                    }}
                    aria-label="Voice input"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zm5 9a1 1 0 1 1 2 0c0 3.53-2.61 6.43-6 6.92V21h3a1 1 0 1 1 0 2H7a1 1 0 1 1 0-2h3v-2.08c-3.39-0.49-6-3.39-6-6.92a1 1 0 1 1 2 0c0 2.76 2.24 5 5 5s5-2.24 5-5z" fill="#257341"/>
                    </svg>
                  </button>
                </div>
              </div>
              <button
                className="ai-chatbot-send-btn"
                onClick={sendMessage}
                disabled={!input.trim() && !file}
                style={{ background: '#257341', display: 'flex', alignItems: 'center', justifyContent: 'center', height: 40 }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" style={{ verticalAlign: 'middle' }}>
                  <path d="M3 20l18-8-18-8v6l12 2-12 2v6z" fill="#fff"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </main>
      {/* Image Viewer Popup (for preview and chat images) */}
      {imageViewer && (
        <div className="ai-chatbot-img-viewer" onClick={() => setImageViewer(null)} style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.7)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img src={imageViewer} alt="full" style={{ maxWidth: '90vw', maxHeight: '90vh', borderRadius: 12, boxShadow: '0 4px 32px rgba(0,0,0,0.18)' }} />
          <button className="ai-chatbot-img-close" onClick={() => setImageViewer(null)} style={{ position: 'absolute', top: 24, right: 32, fontSize: 36, color: '#fff', background: 'none', border: 'none', cursor: 'pointer' }}>&times;</button>
        </div>
      )}
    </div>
  );
}