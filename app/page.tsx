'use client';
import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowUp, AudioLines, Check, ChevronDown, Copy, Menu, Plus, RotateCcw, Sparkles, Terminal, X, Zap } from 'lucide-react';
type Message = { role: 'user' | 'model'; content: string; id: string };
const starters = [
  { icon: '💥', title: 'I just broke something', prompt: 'I just broke something. What do I do?!' },
  { icon: '🧠', title: 'Explain quantum physics', prompt: 'Explain quantum physics like I am five.' },
  { icon: '💻', title: 'Make me some code', prompt: 'Write a small JavaScript app that counts how many times I say Oh Shoot.' },
  { icon: '🚀', title: 'Maximum OH SHOOT', prompt: 'OH SHOOT OH SHOOT OH SHOOT. ACTIVATE MAXIMUM OH SHOOT MODE.' },
];
function CodeSnippet({ language, code }: { language: string; code: string }) {
  const [copied, setCopied] = useState(false);
  async function copyCode() { await navigator.clipboard.writeText(code); setCopied(true); window.setTimeout(() => setCopied(false), 1400); }
  return <div className="code-window"><div className="code-top"><div className="window-dots"><i/><i/><i/></div><span><Terminal size={13}/>{language.toUpperCase()} · OH SHOOT EDITION</span><button onClick={copyCode} aria-label="Copy code">{copied ? <Check size={14}/> : <Copy size={14}/>} {copied ? 'Copied' : 'Copy'}</button></div><pre><code>{code}</code></pre></div>;
}
function renderContent(content: string) {
  const chunks = content.split(/```([\w-]*)\n?([\s\S]*?)```/g); const nodes = [];
  for (let i = 0; i < chunks.length; i += 3) {
    if (chunks[i]) { const lines = chunks[i].split('\n'); nodes.push(<p key={`p${i}`} className="message-paragraph">{lines.map((line, j) => <span key={j}>{line}{j < lines.length - 1 && <br/>}</span>)}</p>); }
    if (chunks[i + 2] !== undefined) nodes.push(<CodeSnippet key={`c${i}`} language={chunks[i + 1] || 'code'} code={chunks[i + 2].replace(/^\n|\n$/g, '')}/>);
  } return nodes;
}
export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]); const [input, setInput] = useState(''); const [loading, setLoading] = useState(false); const [menuOpen, setMenuOpen] = useState(false); const [historyOpen, setHistoryOpen] = useState(false);
  const [history, setHistory] = useState<{id:string; title:string; messages:Message[]}[]>([]); const bottomRef = useRef<HTMLDivElement>(null); const inputRef = useRef<HTMLTextAreaElement>(null);
  useEffect(() => { try { const saved = localStorage.getItem('oh-shoot-history'); if (saved) setHistory(JSON.parse(saved)); } catch {} }, []);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }); }, [messages, loading]);
  function saveCurrent(next: Message[]) { if (!next.length) return; const item = { id: next[0].id, title: next.find(m => m.role === 'user')?.content.slice(0, 44) || 'OH SHOOT chat', messages: next }; setHistory(prev => { const updated = [item, ...prev.filter(h => h.id !== item.id)].slice(0, 15); localStorage.setItem('oh-shoot-history', JSON.stringify(updated)); return updated; }); }
  function newChat() { saveCurrent(messages); setMessages([]); setInput(''); setHistoryOpen(false); inputRef.current?.focus(); }
  function loadChat(item: typeof history[number]) { setMessages(item.messages); setHistoryOpen(false); }
  async function send(text = input) {
    const trimmed = text.trim(); if (!trimmed || loading) return;
    const userMessage: Message = { role: 'user', content: trimmed, id: crypto.randomUUID() }; const next = [...messages, userMessage]; setMessages(next); setInput(''); setLoading(true);
    try { const response = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: next.map(m => ({ role: m.role, content: m.content })) }) }); const data = await response.json(); if (!response.ok) throw new Error(data.error || 'The Oh Shoot engine had a moment.'); const assistantMessage: Message = { role: 'model', content: data.answer, id: crypto.randomUUID() }; const completed = [...next, assistantMessage]; setMessages(completed); saveCurrent(completed); }
    catch (error) { const assistantMessage: Message = { role: 'model', content: `Oh Shoot! ${error instanceof Error ? error.message : 'Something went wrong.'}`, id: crypto.randomUUID() }; const completed = [...next, assistantMessage]; setMessages(completed); saveCurrent(completed); }
    finally { setLoading(false); inputRef.current?.focus(); }
  }
  function onSubmit(e: FormEvent) { e.preventDefault(); void send(); }
  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); void send(); } }
  return <main className="app-shell">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="topbar"><button className="brand" onClick={newChat} aria-label="Oh Shoot AI home"><span className="brand-mark">OS<span>!</span></span><span className="brand-name">OH SHOOT <b>AI</b></span></button><div className="top-center"><span className="status-dot"/> THE INTERNET'S MOST OH SHOOT AI</div><div className="top-actions"><button className="icon-button mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Open menu"><Menu size={18}/></button><button className="history-button" onClick={() => setHistoryOpen(!historyOpen)}><RotateCcw size={15}/> <span>History</span></button><button className="new-chat-button" onClick={newChat}><Plus size={16}/> <span>New chat</span></button></div></header>
    {historyOpen && <div className="history-popover"><div className="popover-heading">RECENT OH SHOOT MOMENTS <button onClick={() => setHistoryOpen(false)}><X size={15}/></button></div>{history.length ? history.map(item => <button className="history-item" key={item.id} onClick={() => loadChat(item)}><span>💬</span>{item.title}</button>) : <p className="empty-history">No Oh Shoot moments yet.</p>}</div>}
    {menuOpen && <div className="mobile-popover"><button onClick={newChat}><Plus size={15}/> New chat</button><button onClick={() => {setHistoryOpen(true);setMenuOpen(false)}}><RotateCcw size={15}/> History</button></div>}
    <section className={`workspace ${messages.length ? 'has-messages' : ''}`}>
      {messages.length === 0 ? <div className="welcome"><div className="hero-kicker"><span className="kicker-star">✳</span> YOUR NEW FAVORITE DISASTER <span className="kicker-line"/></div><h1>Well, that's an<br/><span>OH SHOOT.</span></h1><p className="hero-subtitle">The AI that gets it. The AI that says it.<br/><strong>The AI that IS it.</strong></p>
        <div className="mascot-stage"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="mascot-glow"/><div className="mascot-image mascot-one"><Image src="/characters/oh-shoot-1.webp" alt="Oh Shoot monkey mascot" fill sizes="(max-width: 600px) 38vw, 230px" priority/></div><div className="mascot-image mascot-two"><Image src="/characters/oh-shoot-2.webp" alt="Pink Oh Shoot mascot" fill sizes="(max-width: 600px) 28vw, 170px" priority/></div><div className="mascot-image mascot-three"><Image src="/characters/oh-shoot-3.webp" alt="Green gorilla mascot" fill sizes="(max-width: 600px) 32vw, 190px"/></div><div className="mascot-image mascot-four"><Image src="/characters/oh-shoot-4.webp" alt="Oh Shoot gorilla reaction" fill sizes="100px"/></div><div className="floating-tag tag-left">OH SHOOT!</div><div className="floating-tag tag-right">SUPER DUPER</div><div className="spark spark-a">✦</div><div className="spark spark-b">✳</div></div>
        <div className="starter-grid">{starters.map((s,i) => <button className="starter-card" key={s.title} onClick={() => void send(s.prompt)}><span className={`starter-icon starter-${i}`}>{s.icon}</span><span>{s.title}</span><span className="starter-arrow">↗</span></button>)}</div></div> : <div className="chat-feed">{messages.map(m => <article className={`message-row ${m.role === 'user' ? 'from-user' : 'from-ai'}`} key={m.id}>{m.role === 'model' && <div className="avatar-mini">OS<span>!</span></div>}<div className={`message-bubble ${m.role === 'user' ? 'user-bubble' : 'ai-bubble'}`}>{m.role === 'model' && <div className="message-label"><Sparkles size={12}/> OH SHOOT AI</div>}{renderContent(m.content)}</div></article>)}{loading && <article className="message-row from-ai"><div className="avatar-mini">OS<span>!</span></div><div className="message-bubble ai-bubble typing-bubble"><div className="message-label"><Sparkles size={12}/> OH SHOOT AI</div><div className="typing"><i/><i/><i/><span>Cooking up an Oh Shoot...</span></div></div></article>}<div ref={bottomRef}/></div>}
    </section>
    <footer className={`composer-wrap ${messages.length ? 'composer-chat' : ''}`}><form className="composer" onSubmit={onSubmit}><div className="composer-topline"><span><span className="composer-live"/> OH SHOOT ENGINE ONLINE</span><span className="model-label"><Zap size={12}/> GEMINI FLASH-LITE <ChevronDown size={12}/></span></div><textarea ref={inputRef} value={input} onChange={e => setInput(e.target.value)} onKeyDown={onKeyDown} placeholder="Say something. Anything. Oh shoot..." rows={1} aria-label="Message Oh Shoot AI"/><div className="composer-bottom"><div className="composer-hint"><span>↵</span> to send <span className="hint-divider">·</span> <span>shift + ↵</span> for new line</div><button className="send-button" type="submit" disabled={!input.trim() || loading} aria-label="Send message">{loading ? <AudioLines size={18}/> : <ArrowUp size={19}/>}</button></div></form><div className="disclaimer"><span>OH SHOOT AI CAN MAKE MISTAKES.</span> BUT IT WILL NEVER MISS AN OH SHOOT. <span className="footer-spark">✳</span></div></footer>
    <div className="side-stamp"><span>OS</span><b>EST. OH SHOOT</b><span>✳</span></div><div className="bottom-marquee" aria-hidden="true"><div>{Array.from({length:10},(_,i)=><span key={i}>OH SHOOT <b>✳</b> SUPER DUPER OH SHOOT <b>✳</b> </span>)}</div></div>
  </main>;
}
