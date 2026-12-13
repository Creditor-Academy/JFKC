const CANON = {
  cpa: 'bookkeeping',
  accounting: 'bookkeeping',
  accountant: 'bookkeeping',
  bookkeeper: 'bookkeeping',
  books: 'bookkeeping',
  price: 'pricing',
  prices: 'pricing',
  cost: 'pricing',
  costs: 'pricing',
  quote: 'pricing',
  fee: 'pricing',
  fees: 'pricing',
  rate: 'pricing',
  rates: 'pricing',
  job: 'career',
  jobs: 'career',
  vacancy: 'career',
  vacancies: 'career',
  hiring: 'career',
  cv: 'career',
  resume: 'career',
  careers: 'career',
  elearning: 'elearning',
  course: 'elearning',
  courses: 'elearning',
  delhi: 'india',
  seattle: 'seattle',
  usa: 'seattle',
  america: 'seattle',
  wa: 'whatsapp',
  scorm: 'lms',
  xapi: 'lms',
  translate: 'translation',
  translation: 'translation',
  language: 'translation',
  languages: 'translation',
  localization: 'translation',
  localisation: 'translation',
  address: 'office',
  phone: 'phone',
  call: 'phone',
  telephone: 'phone',
  mail: 'email',
  sample: 'sample',
  samples: 'sample',
  showreel: 'sample',
  video: 'sample',
  videos: 'sample',
  staffing: 'recruitment',
  talent: 'recruitment',
  hardware: 'amc',
  maintenance: 'amc',
  hour: 'hours',
  hours: 'hours',
  schedule: 'hours',
  whatsapp: 'whatsapp',
  audit: 'audit',
  gamification: 'immersive',
  vr: 'immersive',
  scenario: 'immersive',
};

const STOP = new Set(
  'a an the is are do does did you your we our i me my to for of and or on in at it this that with from be can could would should will just into please tell me us any some'.split(
    ' ',
  ),
);

export const CONFIDENCE_THRESHOLD = 0.28;

export function normalize(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/e-learning/g, 'elearning')
    .replace(/x-api/g, 'xapi')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function tokens(text) {
  return normalize(text)
    .split(' ')
    .filter((word) => word.length > 1 && !STOP.has(word))
    .map((word) => CANON[word] || word);
}

function termFrequency(list) {
  const map = new Map();
  for (const term of list) map.set(term, (map.get(term) || 0) + 1);
  const total = list.length || 1;
  for (const [term, count] of map) map.set(term, count / total);
  return map;
}

export function buildIndex(knowledge) {
  const docs = knowledge.intents.map((intent) => {
    const questions = intent.questions || [];
    const tokenList = tokens([intent.title, ...questions].join(' '));
    return {
      intent,
      tokens: tokenList,
      questionNorms: questions.map((question) => normalize(question)),
    };
  });
  const documentFrequency = new Map();
  for (const doc of docs) {
    for (const term of new Set(doc.tokens)) {
      documentFrequency.set(term, (documentFrequency.get(term) || 0) + 1);
    }
  }
  const totalDocs = docs.length || 1;
  const idf = (term) => Math.log((totalDocs + 1) / ((documentFrequency.get(term) || 0) + 1)) + 1;
  const vectors = docs.map((doc) => {
    const freq = termFrequency(doc.tokens);
    const vec = new Map();
    let sum = 0;
    for (const [term, weight] of freq) {
      const value = weight * idf(term);
      vec.set(term, value);
      sum += value * value;
    }
    return { ...doc, vec, length: Math.sqrt(sum) || 1 };
  });
  return { idf, vectors };
}

export function matchQuery(query, index, threshold = CONFIDENCE_THRESHOLD, options = {}) {
  if (threshold && typeof threshold === 'object') {
    options = threshold;
    threshold = CONFIDENCE_THRESHOLD;
  }
  const boostIds = new Set(options.boostIds || []);
  const boost = options.boost ?? 0.2;
  const generalIds = new Set([
    'pricing', 'whatsapp', 'phones', 'email', 'hours', 'hours-india', 'hours-us',
    'consultation', 'reply-time', 'office-india', 'office-seattle', 'careers',
    'linkedin', 'onsite-support', 'contact-page', 'india-phone', 'us-phone',
    'free-ai-audit', 'start-date',
  ]);
  const queryTokens = tokens(query);
  const queryNorm = normalize(query);
  if (!queryTokens.length || !index?.vectors?.length) {
    return { confident: false, score: 0, intent: null };
  }
  const freq = termFrequency(queryTokens);
  const queryVec = new Map();
  let sum = 0;
  for (const [term, weight] of freq) {
    const value = weight * index.idf(term);
    queryVec.set(term, value);
    sum += value * value;
  }
  const queryLength = Math.sqrt(sum) || 1;
  let best = null;
  let bestScore = 0;
  let second = 0;
  const scored = [];

  for (const doc of index.vectors) {
    let dot = 0;
    for (const [term, weight] of queryVec) {
      const other = doc.vec.get(term);
      if (other) dot += weight * other;
    }
    let score = dot / (queryLength * doc.length);
    if (queryNorm.length >= 4) {
      for (const question of doc.questionNorms) {
        if (question.includes(queryNorm) || (queryNorm.includes(question) && question.length >= 10)) {
          score += 0.45;
          break;
        }
      }
    }
    scored.push({ intent: doc.intent, score });
    if (score > bestScore) {
      second = bestScore;
      bestScore = score;
      best = doc.intent;
    } else if (score > second) {
      second = score;
    }
  }

  if (boostIds.size && best && !generalIds.has(best.id)) {
    let boosted = null;
    let boostedScore = 0;
    for (const item of scored) {
      if (boostIds.has(item.intent.id) && item.score > boostedScore) {
        boosted = item.intent;
        boostedScore = item.score;
      }
    }
    if (boosted && boosted.id !== best.id && boostedScore + boost >= bestScore) {
      second = bestScore;
      best = boosted;
      bestScore = boostedScore + boost;
    }
  }

  const separated = bestScore - second >= 0.015 || bestScore >= 0.55;
  return {
    confident: Boolean(best) && bestScore >= threshold && separated,
    score: bestScore,
    intent: bestScore >= threshold ? best : null,
  };
}

export function intentById(knowledge, id) {
  return knowledge.intents.find((intent) => intent.id === id) || null;
}
