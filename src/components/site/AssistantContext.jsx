import { createContext, useContext, useMemo, useState } from 'react';

const AssistantContext = createContext(null);

export function AssistantProvider({ children }) {
  const [pageAssistant, setPageAssistant] = useState(null);
  const [open, setOpen] = useState(false);
  const value = useMemo(
    () => ({
      pageAssistant,
      setPageAssistant,
      open,
      openChat: () => setOpen(true),
      closeChat: () => setOpen(false),
    }),
    [pageAssistant, open],
  );
  return <AssistantContext.Provider value={value}>{children}</AssistantContext.Provider>;
}

export function usePageAssistant() {
  const value = useContext(AssistantContext);
  if (!value) throw new Error('usePageAssistant must be used inside AssistantProvider');
  return value;
}
