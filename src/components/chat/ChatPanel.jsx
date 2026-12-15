import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import knowledge from '../../data/chatbot/knowledge.json';
import { buildIndex, intentById, matchQuery } from '../../data/chatbot/match.js';
import { phones } from '../../data/site';
import { track } from '../../lib/track';

const index = buildIndex(knowledge);
const CONTACT_SCRIPT_URL = import.meta.env.VITE_CONTACT_SCRIPT_URL;

function seedMessages(greeting, assistant, initialQuestion, initialIntent) {
  const messages = [{ role: 'bot', text: greeting, links: [], confident: true }];
  if (initialIntent) {
    const intent = intentById(knowledge, initialIntent);
    if (!intent) return messages;
    messages.push({ role: 'user', text: intent.title });
    messages.push({ role: 'bot', text: intent.answer, links: intent.links, confident: true });
    return messages;
  }
  const trimmed = String(initialQuestion || '').trim();
  if (!trimmed) return messages;
  const result = matchQuery(trimmed, index, { boostIds: assistant?.boostIds || [] });
  const source = result.confident && result.intent ? result.intent : null;
  messages.push({ role: 'user', text: trimmed });
  messages.push({
    role: 'bot',
    text: source ? source.answer : knowledge.fallback.answer,
    links: source ? source.links : knowledge.fallback.links,
    confident: Boolean(source),
  });
  return messages;
}

const welcome = {
  role: 'bot',
  text: 'Ask about services, samples, hours, or pricing. I only answer from published JFKC pages.',
  links: [],
  confident: true,
};

function AnswerLinks({ links }) {
  if (!links?.length) return null;
  return (
    <ul className="mt-2 flex flex-col gap-1">
      {links.map((link) => (
        <li key={link.label}>
          {link.to ? (
            <Link to={link.to} className="text-sm font-semibold text-[#EA580C] underline-offset-2 hover:underline">
              {link.label}
            </Link>
          ) : (
            <a
              href={link.href}
              className="text-sm font-semibold text-[#EA580C] underline-offset-2 hover:underline"
              {...(link.href?.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
              onClick={() => {
                if (link.href?.includes('wa.me')) track('chatbot_whatsapp_click');
              }}
            >
              {link.label}
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

function LeadForm() {
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get('name') || ''),
      email: String(data.get('email') || ''),
      phone: String(data.get('phone') || ''),
      message: String(data.get('message') || ''),
    };
    if (!CONTACT_SCRIPT_URL) {
      setStatus('The form is temporarily unavailable. Please call or email us.');
      return;
    }
    setSending(true);
    try {
      await fetch(CONTACT_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: new URLSearchParams({
          name: payload.name,
          phone: payload.phone,
          email: payload.email,
          message: `Chatbot: ${payload.message}`,
        }),
      });
      track('chatbot_lead_submit');
      setStatus('Submitted. We reply within 1 business day.');
      form.reset();
    } catch (error) {
      console.error('Chatbot lead submission failed:', error);
      setStatus('Not submitted. Please call or email us.');
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="mt-3 space-y-2 rounded-2xl bg-[#FFF7ED] p-3">
      <p className="text-xs font-semibold text-[#0A0A12]">Send a note</p>
      <input required name="name" autoComplete="name" placeholder="Name" aria-label="Name" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
      <input required name="email" type="email" autoComplete="email" placeholder="Email" aria-label="Email" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
      <input name="phone" type="tel" autoComplete="tel" placeholder="Phone (optional)" aria-label="Phone, optional" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
      <textarea required name="message" rows={2} placeholder="Message" aria-label="Message" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
      <button type="submit" className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#F97316] text-sm font-semibold text-white hover:bg-[#EA580C]" disabled={sending}>
        {sending ? 'Sending…' : 'Send'}
      </button>
      {status ? <p className="text-xs text-[#1F2937]" role="status">{status}</p> : null}
    </form>
  );
}

const ChatPanel = ({
  onClose,
  assistant = null,
  embedded = false,
  inputId = 'jfkc-chat-input',
  initialQuestion = '',
  initialIntent = '',
}) => {
  const titleId = useId();
  const inputRef = useRef(null);
  const [draft, setDraft] = useState('');
  const greeting = assistant?.greeting || welcome.text;
  const chips = assistant?.chips || knowledge.chips;
  const [messages, setMessages] = useState(() => seedMessages(greeting, assistant, initialQuestion, initialIntent));

  useEffect(() => {
    if (!embedded) inputRef.current?.focus();
    if (!onClose) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, embedded]);

  const pushAnswer = (intent, confident, intentId) => {
    if (assistant) track('assistant_message', { service: assistant.service });
    track('chatbot_question', { intent: intentId });
    const source = confident && intent ? intent : null;
    setMessages((current) => [
      ...current,
      {
        role: 'bot',
        text: source ? source.answer : knowledge.fallback.answer,
        links: source ? source.links : knowledge.fallback.links,
        confident: Boolean(source),
      },
    ]);
  };

  const ask = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((current) => [...current, { role: 'user', text: trimmed }]);
    const result = matchQuery(trimmed, index, { boostIds: assistant?.boostIds || [] });
    pushAnswer(result.intent, result.confident, result.confident ? result.intent.id : 'low_confidence');
    setDraft('');
  };

  const askIntent = (id) => {
    const intent = intentById(knowledge, id);
    if (!intent) return;
    setMessages((current) => [...current, { role: 'user', text: intent.title }]);
    pushAnswer(intent, true, intent.id);
  };

  const showHelp = messages.some((message) => message.role === 'bot' && message.confident === false);
  const title = assistant?.name || 'Ask JFKC';

  return (
    <section
      id={embedded ? 'bookkeeping-assistant-panel' : 'jfkc-chat-panel'}
      role={embedded ? 'region' : 'dialog'}
      aria-modal="false"
      aria-labelledby={titleId}
      className={`flex flex-col overflow-hidden rounded-3xl bg-white text-[#1F2937] shadow-2xl ring-1 ring-slate-200 ${embedded ? 'max-h-[32rem] w-full' : 'max-h-[min(32rem,calc(100vh-8.5rem))] w-[min(24rem,calc(100vw-2rem))]'}`}
    >
      <header className="flex items-center justify-between gap-3 bg-[#0A0A12] px-4 py-3 text-white">
        <div>
          <h2 id={titleId} className="text-sm font-semibold">{title}</h2>
          <p className="text-xs text-white/70">Answers from the published site</p>
        </div>
        {onClose ? (
          <button type="button" className="min-h-11 min-w-11 rounded-full text-sm font-semibold hover:bg-white/10" onClick={onClose}>
            Close
          </button>
        ) : null}
      </header>
      <div className="flex flex-wrap gap-2 px-3 py-2" aria-label="Suggested questions">
        {chips.map((chip) => (
          <button
            key={chip.intent}
            type="button"
            className="rounded-full bg-[#FFF7ED] px-3 py-2 text-xs font-semibold text-[#0A0A12] hover:bg-orange-100"
            onClick={() => askIntent(chip.intent)}
          >
            {chip.label}
          </button>
        ))}
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto px-3 pb-3" aria-live="polite">
        {messages.map((message, index) => (
          <div key={`${message.role}-${index}`} className={message.role === 'user' ? 'ml-8 rounded-2xl bg-[#0A0A12] px-3 py-2 text-sm text-white' : 'mr-6 rounded-2xl bg-slate-50 px-3 py-2 text-sm'}>
            <p>{message.text}</p>
            <AnswerLinks links={message.links} />
          </div>
        ))}
        {showHelp ? (
          <div className="rounded-2xl ring-1 ring-slate-200 p-3">
            <p className="text-xs font-semibold text-[#0A0A12]">Talk to a person</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <a className="rounded-full bg-[#25D366] px-3 py-2 text-xs font-semibold text-[#0A0A12]" href={phones.whatsapp} onClick={() => track('chatbot_whatsapp_click')}>WhatsApp</a>
              <a className="rounded-full bg-[#F97316] px-3 py-2 text-xs font-semibold text-white" href={`tel:${phones.indiaTel}`}>Call India</a>
              <a className="rounded-full bg-[#0A0A12] px-3 py-2 text-xs font-semibold text-white" href={`tel:${phones.usTel}`}>Call US</a>
              <Link className="rounded-full bg-white px-3 py-2 text-xs font-semibold text-[#0A0A12] ring-1 ring-slate-200" to="/contact#consult">Book a free consultation</Link>
            </div>
            <LeadForm />
          </div>
        ) : null}
      </div>
      <form
        className="flex gap-2 border-t border-slate-200 p-3"
        onSubmit={(event) => {
          event.preventDefault();
          ask(draft);
        }}
      >
        <label className="sr-only" htmlFor={inputId}>Your question</label>
        <input
          id={inputId}
          ref={inputRef}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          className="min-h-11 flex-1 rounded-full border border-slate-200 px-4 text-sm"
          placeholder="Ask a question"
        />
        <button type="submit" className="min-h-11 rounded-full bg-[#F97316] px-4 text-sm font-semibold text-white hover:bg-[#EA580C]">
          Send
        </button>
      </form>
    </section>
  );
};

export default ChatPanel;
