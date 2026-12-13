import { useState } from 'react';

const BRANCH = {
  start: {
    prompt: 'Sample scene. A customer says the delivery is late.',
    options: [
      { id: 'ask', label: 'Ask what happened', next: 'ask' },
      { id: 'policy', label: 'Read the policy first', next: 'policy' },
      { id: 'transfer', label: 'Transfer immediately', next: 'transfer' },
    ],
  },
  ask: { prompt: 'The customer explains the delay. Next, offer a checked update. A designer reviews this branch before it is a course.', options: [{ id: 'start', label: 'Replay the sample', next: 'start' }] },
  policy: { prompt: 'The customer interrupts. The branch marks this as a miss. A person still decides the final feedback.', options: [{ id: 'start', label: 'Replay the sample', next: 'start' }] },
  transfer: { prompt: 'The call moves on before the problem is heard. The sample flags that choice.', options: [{ id: 'start', label: 'Replay the sample', next: 'start' }] },
};

const CARDS = [
  ['Open', 'Sample card. Say who you are and the reason for the call.'],
  ['Listen', 'Sample card. Let the person finish before you answer.'],
  ['Close', 'Sample card. Repeat the next step and when it will happen.'],
];

const LESSONS = {
  safety: {
    outline: ['What the sample hazard is', 'The one action to take', 'Who to tell'],
    lesson: 'Sample lesson. Stop, make the area safe, and tell the lead. A person reviews this before it is taught.',
  },
  hire: {
    outline: ['Where the sample tools live', 'The first task on day one', 'Who answers questions'],
    lesson: 'Sample lesson. Open the tool list, finish the first task, and ask the named lead. A person reviews this before it is taught.',
  },
  tone: {
    outline: ['The sample situation', 'Words that help', 'Words to avoid'],
    lesson: 'Sample lesson. Acknowledge the problem, then state the next step. A person reviews this before it is taught.',
  },
};

const BOARD = [
  { name: 'Sample learner A', points: 80 },
  { name: 'Sample learner B', points: 50 },
  { name: 'You (sample)', points: 0 },
];

function Panel({ title, children }) {
  return (
    <article className="glass rounded-3xl p-4">
      <h3 className="text-sm font-semibold tracking-wide text-[#FDBA74]">{title}</h3>
      {children}
    </article>
  );
}

export function ElearningSamples({ compact = false }) {
  const [node, setNode] = useState('start');
  const [card, setCard] = useState(0);
  const [topic, setTopic] = useState('safety');
  const [stage, setStage] = useState('outline');
  const [points, setPoints] = useState(0);
  const [badge, setBadge] = useState(false);
  const scene = BRANCH[node];
  const lesson = LESSONS[topic];
  const board = BOARD.map((row) => (row.name === 'You (sample)' ? { ...row, points } : row)).sort((a, b) => b.points - a.points);

  const branching = (
    <Panel title="Branching scenario · sample">
      <p className="mt-3 text-sm text-white/80" aria-live="polite">{scene.prompt}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {scene.options.map((option) => (
          <button key={option.id} type="button" className="min-h-11 rounded-full bg-white/10 px-3 text-sm font-semibold" onClick={() => setNode(option.next)}>
            {option.label}
          </button>
        ))}
      </div>
    </Panel>
  );

  const game = (
    <Panel title="Gamification · sample">
      <p className="mt-2 text-xs text-white/50">Sample learners. Not clients.</p>
      <button
        type="button"
        className="mt-3 min-h-11 rounded-full bg-[#F97316] px-4 text-sm font-semibold"
        onClick={() => {
          setPoints((value) => value + 20);
          setBadge(true);
        }}
      >
        Complete a sample lesson
      </button>
      <p className="mt-3 text-sm" aria-live="polite">Points {points}{badge ? ' · Badge: First card' : ''}</p>
      <ol className="mt-2 space-y-1 text-sm text-white/80">
        {board.map((row, index) => (
          <li key={row.name}>{index + 1}. {row.name} — {row.points}</li>
        ))}
      </ol>
    </Panel>
  );

  const micro = (
    <Panel title="Micro-learning · sample">
      <p className="mt-3 text-xs text-white/50">Card {card + 1} of {CARDS.length}</p>
      <h4 className="mt-1 font-semibold">{CARDS[card][0]}</h4>
      <p className="mt-2 text-sm text-white/80">{CARDS[card][1]}</p>
      <div className="mt-3 flex gap-2">
        <button type="button" className="min-h-11 rounded-full bg-white/10 px-3 text-sm" onClick={() => setCard((value) => (value + CARDS.length - 1) % CARDS.length)}>Previous</button>
        <button type="button" className="min-h-11 rounded-full bg-white/10 px-3 text-sm" onClick={() => setCard((value) => (value + 1) % CARDS.length)}>Next card</button>
      </div>
    </Panel>
  );

  const draft = (
    <Panel title="AI content draft · sample">
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Sample topic">
        {[
          ['safety', 'Safety briefing'],
          ['hire', 'New-hire tools'],
          ['tone', 'Customer tone'],
        ].map(([id, label]) => (
          <button key={id} type="button" aria-pressed={topic === id} className={`min-h-11 rounded-full px-3 text-sm font-semibold ${topic === id ? 'bg-[#F97316]' : 'bg-white/10'}`} onClick={() => { setTopic(id); setStage('outline'); }}>
            {label}
          </button>
        ))}
      </div>
      {stage === 'outline' ? (
        <>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-white/80">
            {lesson.outline.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <button type="button" className="mt-3 min-h-11 rounded-full bg-[#F97316] px-4 text-sm font-semibold" onClick={() => setStage('lesson')}>Turn the outline into a lesson</button>
        </>
      ) : (
        <p className="mt-3 text-sm text-white/80" aria-live="polite">{lesson.lesson}</p>
      )}
    </Panel>
  );

  const blocks = [branching, game, micro, draft];
  if (compact) {
    return <div className="grid gap-3 lg:grid-cols-2">{blocks}</div>;
  }
  return <div className="space-y-4">{blocks}</div>;
}
