import { useState } from 'react';
import { Link } from 'react-router-dom';
import { REVIEW_FLAG, SAMPLE_DOCS } from '../../data/demo/bookkeepingDemo';

const invoice = SAMPLE_DOCS.find((item) => item.id === 'inv-1');

export function BooksPeek() {
  const [open, setOpen] = useState(false);
  return (
    <article className="glass rounded-3xl p-4">
      <h3 className="text-sm font-semibold text-[#FDBA74]">Bookkeeping sample · not your file</h3>
      <p className="mt-2 text-sm text-white/70">{invoice.vendor} · {invoice.number}</p>
      <button type="button" className="mt-3 min-h-11 rounded-full bg-[#F97316] px-4 text-sm font-semibold" onClick={() => setOpen(true)}>
        Read the sample invoice
      </button>
      {open ? (
        <dl className="mt-3 grid grid-cols-2 gap-2 text-sm" aria-live="polite">
          <div><dt className="text-white/50">Date</dt><dd>{invoice.date}</dd></div>
          <div><dt className="text-white/50">Amount</dt><dd>{invoice.amount}</dd></div>
          <div><dt className="text-white/50">Category</dt><dd>{invoice.category}</dd></div>
          <div><dt className="text-white/50">Flag</dt><dd>{invoice.review ? REVIEW_FLAG : 'No review flag on this sample'}</dd></div>
        </dl>
      ) : null}
      <Link to="/bookkeeping-accounting-cpa#bookkeeping-demo" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-[#FDBA74]">
        Open the upload-to-report demo
      </Link>
    </article>
  );
}
