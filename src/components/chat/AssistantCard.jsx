import { useRef, useState } from 'react';
import { track } from '../../lib/track';

export function AssistantCard({ assistant }) {
  const [Chat, setChat] = useState(null);
  const [draft, setDraft] = useState('');
  const [seed, setSeed] = useState({ text: '', intent: '' });
  const opened = useRef(false);

  const start = async ({ text = '', intent = '' }) => {
    if (!opened.current) {
      opened.current = true;
      track('assistant_open', { service: assistant.service });
    }
    track('assistant_message', { service: assistant.service });
    setSeed({ text: String(text || '').trim(), intent });
    if (!Chat) {
      const module = await import('./ChatPanel.jsx');
      setChat(() => module.default);
    }
  };

  return (
    <section id="bookkeeping-assistant" className="scroll-mt-24 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold tracking-[0.18em] text-[#F97316] uppercase">JFKC AI assistant</p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#0A0A12]">Ask the {assistant.name}</h2>
      <p className="mt-2 text-sm font-semibold text-[#0A0A12]">AI-driven, human-checked.</p>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#475569]">{assistant.blurb} Answers come only from published JFKC pages.</p>
      <div className="mt-6 max-w-xl">
        {Chat ? (
          <Chat assistant={assistant} embedded inputId="bookkeeping-assistant-input" initialQuestion={seed.text} initialIntent={seed.intent} />
        ) : (
          <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200">
            <div className="bg-[#0A0A12] px-4 py-3 text-white">
              <p className="text-sm font-semibold">{assistant.name}</p>
              <p className="text-xs text-white/70">Answers from the published site</p>
            </div>
            <div className="px-4 py-3">
              <p className="mr-8 rounded-2xl bg-slate-50 px-3 py-2 text-sm text-[#1F2937]">{assistant.greeting}</p>
              <div className="mt-3 flex flex-wrap gap-2" aria-label="Suggested questions">
                {assistant.chips.map((chip) => (
                  <button
                    key={chip.intent}
                    type="button"
                    className="rounded-full bg-[#FFF7ED] px-3 py-2 text-xs font-semibold text-[#0A0A12] hover:bg-orange-100"
                    onClick={() => start({ intent: chip.intent })}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>
            <form
              className="flex gap-2 border-t border-slate-200 p-3"
              onSubmit={(event) => {
                event.preventDefault();
                start({ text: draft });
              }}
            >
              <label className="sr-only" htmlFor="bookkeeping-assistant-input">Your question</label>
              <input
                id="bookkeeping-assistant-input"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                className="min-h-11 flex-1 rounded-full border border-slate-200 px-4 text-sm"
                placeholder="Ask a question"
              />
              <button type="submit" className="min-h-11 rounded-full bg-[#F97316] px-4 text-sm font-semibold text-white">
                Send
              </button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
