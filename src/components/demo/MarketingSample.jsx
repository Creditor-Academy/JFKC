import { useState } from 'react';

export function MarketingSample() {
  const [scanned, setScanned] = useState(false);
  return (
    <article className="glass rounded-3xl p-4">
      <h3 className="text-sm font-semibold text-[#FDBA74]">Website sample · Sample Co.</h3>
      <p className="mt-2 text-sm text-white/70">A fictional page. Nothing is uploaded. Rankings are not estimated.</p>
      <button type="button" className="mt-3 min-h-11 rounded-full bg-[#F97316] px-4 text-sm font-semibold" onClick={() => setScanned(true)}>
        Scan the sample page
      </button>
      {scanned ? (
        <ul className="mt-3 space-y-2 text-sm text-white/80" aria-live="polite">
          <li>Title is present on the sample page.</li>
          <li>One section has no description yet.</li>
          <li>Draft line: “Sample Co. helps teams ship work.” A marketer checks it before it is published.</li>
        </ul>
      ) : null}
    </article>
  );
}
