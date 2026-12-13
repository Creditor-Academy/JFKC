import { useState } from 'react';
import { track } from '../../lib/track';

const ChatLauncher = () => {
  const [open, setOpen] = useState(false);
  const [Panel, setPanel] = useState(null);

  const toggle = async () => {
    if (open) {
      setOpen(false);
      return;
    }
    if (!Panel) {
      const module = await import('./ChatPanel.jsx');
      setPanel(() => module.default);
    }
    setOpen(true);
    track('chatbot_open');
  };

  return (
    <>
      {open && Panel ? <Panel onClose={() => setOpen(false)} /> : null}
      <button
        type="button"
        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#0A0A12] px-4 text-sm font-semibold text-white shadow-[0_0_24px_rgba(249,115,22,0.45)] ring-1 ring-[#F97316]/40 hover:bg-[#1F2937]"
        aria-expanded={open}
        aria-controls="jfkc-chat-panel"
        onClick={toggle}
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F97316] text-xs" aria-hidden="true">
          JF
        </span>
        Ask JFKC
      </button>
    </>
  );
};

export default ChatLauncher;
