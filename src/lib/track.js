export const track = (event, params = {}) => {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
};

export const goToConsult = (event) => {
  if (typeof document === 'undefined') return false;
  const el = document.getElementById('consult');
  if (!el) return false;
  event?.preventDefault();
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  return true;
};

export const prefillConsult = (detail) => {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('jf:prefill', { detail }));
};
