import { useEffect, useState } from 'react';
import { phones } from '../../data/site';
import { track } from '../../lib/track';
import { usePageAssistant } from './AssistantContext';

const FIELD = new Set(['INPUT', 'TEXTAREA', 'SELECT']);

export function ActionDock() {
  const { pageAssistant, open, openChat, closeChat } = usePageAssistant();
  const [menu, setMenu] = useState(false);
  const [calls, setCalls] = useState(false);
  const [parked, setParked] = useState(false);
  const [Panel, setPanel] = useState(null);

  useEffect(() => {
    const onFocusIn = (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest('[data-action-dock]')) return;
      if (FIELD.has(target.tagName)) setParked(true);
    };
    const onFocusOut = () => {
      window.setTimeout(() => {
        const active = document.activeElement;
        if (!(active instanceof Element)) {
          setParked(false);
          return;
        }
        if (active.closest('[data-action-dock]')) return;
        if (!FIELD.has(active.tagName)) setParked(false);
      }, 0);
    };
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    return () => {
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  const ask = async () => {
    if (!Panel) {
      const module = await import('../chat/ChatPanel.jsx');
      setPanel(() => module.default);
    }
    setMenu(false);
    openChat();
    if (pageAssistant) track('assistant_open', { service: pageAssistant.service });
    else track('chatbot_open');
  };

  const hidden = parked && !open;

  return (
    <div
      data-action-dock
      className={`fixed right-4 bottom-4 z-40 flex max-w-[calc(100vw-2rem)] flex-col items-end gap-2 ${hidden ? 'hidden' : ''}`}
    >
      {open && Panel ? (
        <Panel assistant={pageAssistant} onClose={closeChat} />
      ) : null}
      {menu && !open ? (
        <div className="w-64 rounded-2xl bg-white p-2 text-sm shadow-xl ring-1 ring-slate-200">
          <button
            type="button"
            className="block min-h-11 w-full rounded-xl px-3 text-left font-semibold text-[#0A0A12] hover:bg-orange-50"
            onClick={ask}
          >
            {pageAssistant ? `Ask the ${pageAssistant.name}` : 'Ask JFKC'}
          </button>
          <a
            href={phones.whatsapp}
            className="block min-h-11 rounded-xl px-3 py-2 font-semibold text-[#0A0A12] hover:bg-orange-50"
            onClick={() => track('whatsapp_click', { section: 'floating' })}
          >
            WhatsApp
          </a>
          <button
            type="button"
            className="block min-h-11 w-full rounded-xl px-3 text-left font-semibold text-[#0A0A12] hover:bg-orange-50"
            aria-expanded={calls}
            onClick={() => setCalls((value) => !value)}
          >
            Call
          </button>
          {calls ? (
            <div className="px-2 pb-1">
              <a
                href={`tel:${phones.indiaTel}`}
                className="block rounded-xl px-3 py-2 font-semibold text-[#0A0A12] hover:bg-orange-50"
                onClick={() => track('phone_click', { tel: phones.indiaTel, section: 'floating' })}
              >
                India {phones.indiaDisplay}
              </a>
              <a
                href={`tel:${phones.usTel}`}
                className="block rounded-xl px-3 py-2 font-semibold text-[#0A0A12] hover:bg-orange-50"
                onClick={() => track('phone_click', { tel: phones.usTel, section: 'floating' })}
              >
                US {phones.usDisplay}
              </a>
            </div>
          ) : null}
        </div>
      ) : null}
      <button
        type="button"
        className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#0A0A12] text-sm font-semibold text-white shadow-[0_0_24px_rgba(249,115,22,0.45)] ring-1 ring-[#F97316]/50"
        aria-expanded={menu || open}
        aria-label={open || menu ? 'Close contact options' : 'Contact JFKC'}
        onClick={() => {
          if (open) {
            closeChat();
            return;
          }
          setMenu((value) => !value);
        }}
      >
        {open || menu ? '×' : 'JF'}
      </button>
    </div>
  );
}
