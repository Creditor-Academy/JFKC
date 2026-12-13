const cost = 'It depends on scope. After a free consultation we send a clear proposal before any work starts. [to confirm: pricing approach]';
const where = 'Two offices. India: GF-41, Omaxe Square, Jasola District Centre, New Delhi 110025. India office hours [to confirm]. United States: 600 1st Ave, Seattle, WA 98104, 9:00 AM to 5:00 PM EST, Monday to Friday.';

export const immersiveTopics = [
  { name: 'Gamification', text: 'Game elements such as points, badges, levels and leaderboards, used inside a course so learners can see progress.' },
  { name: 'Scenario Based Learning', text: 'Realistic situations where people apply a skill, with feedback based on what they do. A sales practice conversation is one example.' },
  { name: 'Video Based Learning', text: 'Lessons carried by video, including formats that let a learner look around a place rather than only watch a frame.' },
  { name: 'Story Based Learning', text: 'Narrative lessons, including branching stories where a choice changes what happens next.' },
  { name: 'Branching Simulations', text: 'Decision points with different consequences, so people can practise judgement in a controlled setting.' },
  { name: 'VR Simulations', text: 'Lifelike practice for tasks that are risky or hard to stage, such as a hazardous workplace or a virtual lab.' },
  { name: 'AR Experience', text: 'Digital guidance placed over a real task, such as step-by-step instructions on a piece of equipment.' },
  { name: 'Custom Learning', text: 'Modules, quizzes, simulations and games shaped to a specific objective, built with your subject experts.' },
];

export const technologyTopics = [
  { name: 'LXP Expertise', text: 'Advice on learning experience platforms, pathways, content and the admin work that makes a platform useful.' },
  { name: 'LMS Platform', text: 'Athena is our AI-powered learning management system for courses, progress and training at scale.', href: 'https://lmsathena.com/', linkLabel: 'Visit Athena LMS' },
  { name: 'Learning Portals', text: 'A branded place to find training, with navigation, progress and access on mobile.' },
  { name: 'Interactive Video Framework', text: 'Video with quizzes, hotspots, branching and a way to see what people actually did.' },
  { name: 'Speed Learning', text: 'Short modules for a single point, authored quickly and delivered on mobile.' },
  { name: 'Technology Migration', text: 'Moving legacy courses and interactions onto current tools, then testing them on the devices people use.' },
  { name: 'Authoring Tools Experts', text: 'Help choosing and using authoring tools, building courses, and connecting them to an LMS or LXP.' },
];

export const deliveryTopics = [
  { name: 'Interactive Videos', text: 'Video with quizzes, polls, hotspots and branching, in a browser or on a phone.' },
  { name: 'Online Courses', text: 'Course content for an LMS or LXP, taken at the learner’s pace.' },
  { name: 'Mobile Learning', text: 'Lessons designed to be opened on a phone, not only shrunk from a desktop course.' },
  { name: 'Micro-Learning', text: 'Short bursts aimed at one task or one goal.' },
  { name: 'Blended Learning', text: 'Online modules together with live virtual sessions, workshops or practice.' },
  { name: 'Personalized Learning', text: 'Paths that let people move at different speeds, with multimedia where it helps.' },
  { name: 'Instructor Led Training (ILT)', text: 'A facilitator in the room, with materials built for that session.' },
  { name: 'Virtual Instructor Led Training (VILT)', text: 'Live virtual classrooms and webinars, designed for interaction rather than a one-way broadcast.' },
];

export const moduleTopics = [
  { name: 'Induction & Onboarding', text: 'Orientation that helps a new person understand the organisation and the job.' },
  { name: 'Leadership Training', text: 'Programmes for leadership skills, shaped to the need rather than a generic syllabus.' },
  { name: 'Compliance', text: 'Training on the policies and procedures people are expected to follow.' },
  { name: 'Storytelling for Learning', text: 'How to use story so a course is easier to follow and remember.' },
  { name: 'Product Training', text: 'Features, benefits and usage for employees or clients.' },
  { name: 'Professional Soft Skills Training', text: 'Communication, teamwork, time and similar skills, practised in scenarios.' },
  { name: 'Diversity, Equity & Inclusion', text: 'Workplace learning on diversity, equity and inclusion.' },
  { name: 'Content Authoring Tools', text: 'Hands-on introduction to tools such as Articulate Storyline, Adobe Captivate, Camtasia and Lectora.' },
];

export function offeringFaqs(subject) {
  return [
    { q: `What is included in ${subject}?`, a: `The formats listed on this page. We scope a programme after a conversation about the audience and the outcome.` },
    { q: 'Will this run in our LMS?', a: 'Digital pieces are built to be mobile-friendly and LMS-ready, including SCORM or xAPI where that is the package you need.' },
    { q: 'How much does it cost?', a: cost },
    { q: 'Where are you based?', a: where },
  ];
}
