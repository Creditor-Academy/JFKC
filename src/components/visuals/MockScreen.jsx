import { AiMesh } from './AiMesh';

const LOOKS = {
  course: ['#1F2937', '#F97316', 'Lesson'],
  dashboard: ['#0F172A', '#FB923C', 'Progress'],
  people: ['#111827', '#FDBA74', 'Team'],
  books: ['#172033', '#F97316', 'Close'],
  chat: ['#111827', '#FB923C', 'Choices'],
  map: ['#0B1220', '#FDBA74', 'Offices'],
  portal: ['#101828', '#F97316', 'Portal'],
};

export function MockScreen({ kind = 'course', title = '', className = '' }) {
  const [base, accent, label] = LOOKS[kind] || LOOKS.course;
  return (
    <div className={`mock-screen relative aspect-video overflow-hidden ${className}`} style={{ background: base }}>
      <AiMesh className="opacity-70" />
      <div
        className="mock-screen__glow pointer-events-none absolute -top-8 -right-8 h-40 w-40 rounded-full opacity-80"
        style={{ background: accent }}
        aria-hidden="true"
      />
      <div className="relative flex h-full flex-col p-4 text-white">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-white/30" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/10" />
        </div>
        <p className="mt-4 text-[10px] font-semibold tracking-[0.16em] text-[#FDBA74] uppercase">{label}</p>
        <div className="mt-3 space-y-2" aria-hidden="true">
          <div className="h-2.5 w-4/5 rounded-full bg-white/25" />
          <div className="h-2.5 w-3/5 rounded-full bg-white/15" />
          <div className="mt-4 grid grid-cols-3 gap-2">
            <div className="h-10 rounded-lg bg-white/10" />
            <div className="h-10 rounded-lg bg-white/10" />
            <div className="h-10 rounded-lg" style={{ background: accent }} />
          </div>
        </div>
        {title ? <p className="mt-auto text-sm font-semibold">{title}</p> : null}
      </div>
    </div>
  );
}
