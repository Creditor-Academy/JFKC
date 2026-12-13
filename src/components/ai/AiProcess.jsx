import { BadgeCheck, FileText, Keyboard, Scale, ScanLine, Shuffle } from 'lucide-react';
import { StockPhoto } from '../visuals/StockPhoto';

const before = [
  { icon: Keyboard, title: 'Manual data entry', text: 'Transactions typed in one by one.' },
  { icon: Scale, title: 'Line-by-line reconciliation', text: 'Statements matched by hand.' },
  { icon: FileText, title: 'Report building by hand', text: 'Reports assembled after the close.' },
];

const after = [
  { icon: ScanLine, title: 'AI-assisted capture', text: 'Capture and categorisation prepared for a person to check.' },
  { icon: Shuffle, title: 'Auto-matching', text: 'Suggested matches from the statements, confirmed by a person.' },
  { icon: BadgeCheck, title: 'Chartered Accountant review', text: 'A Chartered Accountant checks the close before reports are relied on.' },
];

function Column({ tone, kicker, title, steps, photo, alt }) {
  const dark = tone === 'after';
  return (
    <article className={`overflow-hidden rounded-3xl ring-1 ${dark ? 'bg-[#0A0A12] text-white ring-white/10' : 'bg-white text-[#0A0A12] ring-slate-200'}`}>
      <StockPhoto name={photo} alt={alt} className="rounded-none" sizes="(min-width: 1024px) 560px, 100vw" />
      <div className="p-5 sm:p-6">
        <p className={`text-xs font-semibold tracking-[0.16em] uppercase ${dark ? 'text-[#FB923C]' : 'text-[#C2410C]'}`}>{kicker}</p>
        <h3 className="mt-2 text-2xl font-semibold">{title}</h3>
        <ol className="mt-5 space-y-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li key={step.title} className="flex gap-3">
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${dark ? 'bg-[#F97316] text-white' : 'bg-[#FFF7ED] text-[#C2410C]'}`}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                  <span className="sr-only">Step {index + 1}</span>
                </span>
                <span>
                  <span className="block text-sm font-semibold">{step.title}</span>
                  <span className={`mt-1 block text-sm leading-relaxed ${dark ? 'text-white/75' : 'text-[#475569]'}`}>{step.text}</span>
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </article>
  );
}

export function AiProcess() {
  return (
    <section id="ai-process" className="scroll-mt-24 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold tracking-[0.18em] text-[#F97316] uppercase">How AI automation works with JFKC</p>
      <h2 className="mt-2 max-w-3xl text-3xl font-semibold tracking-tight text-[#0A0A12]">The same monthly close, with fewer manual hours</h2>
      <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#475569]">
        Do more with fewer manual hours: AI automation plus expert human review. The diagram compares the manual routine with the same work when AI prepares it and a person still checks it.
      </p>
      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <Column
          tone="before"
          kicker="Before"
          title="Manual steps"
          steps={before}
          photo="books-review"
          alt="Colleagues working through a problem together"
        />
        <Column
          tone="after"
          kicker="With AI"
          title="Automated steps, then a human review"
          steps={after}
          photo="books-meeting"
          alt="A team working from laptops and printed figures"
        />
      </div>
    </section>
  );
}
