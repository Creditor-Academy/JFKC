import { aiUseBySlug } from '../../data/aiUse';

export function HowWeUseAi({ slug }) {
  const points = aiUseBySlug[slug];
  if (!points) return null;
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold tracking-[0.18em] text-[#F97316] uppercase">AI in the work</p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#0A0A12]">How we use AI here</h2>
      <ul className="mt-6 grid gap-3 md:grid-cols-3">
        {points.map((point) => (
          <li key={point} className="rounded-2xl bg-white p-4 text-sm leading-relaxed text-[#1F2937] ring-1 ring-orange-100">
            {point}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-[#475569]">People still check the work. This is not a guarantee of speed, savings, or a named model.</p>
    </section>
  );
}
