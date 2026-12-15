function Column({ title, items }) {
  return (
    <article className="glass rounded-3xl p-4">
      <h3 className="text-sm font-semibold text-[#FDBA74]">{title}</h3>
      <ul className="mt-3 space-y-2 text-sm text-white/80">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </article>
  );
}

export function PracticeFacts({ practice }) {
  return (
    <section className="mx-auto grid max-w-6xl gap-3 px-4 py-10 sm:px-6 lg:grid-cols-3">
      <Column title="Team roles" items={practice.roles} />
      <Column title="Regions" items={practice.regions} />
      <Column title="Tools" items={practice.tools} />
    </section>
  );
}
