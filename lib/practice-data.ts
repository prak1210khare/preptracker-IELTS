import type { Section } from "./ielts-store"

// --- Types ---

export interface MCQOption {
  id: string
  text: string
}

export interface MCQQuestion {
  id: string
  question: string
  options: MCQOption[]
  correctId: string
}

export interface ListeningExercise {
  id: string
  title: string
  scenario: string // text-based audio description
  questions: MCQQuestion[]
}

export interface ReadingExercise {
  id: string
  title: string
  passage: string
  questions: MCQQuestion[]
}

export interface WritingPrompt {
  id: string
  title: string
  taskType: "task1" | "task2"
  prompt: string
  tips: string[]
  minWords: number
}

export interface SpeakingTopic {
  id: string
  title: string
  cueCard: string
  followUpQuestions: string[]
  thinkTime: number // seconds
  speakTime: number // seconds
}

// --- Listening Exercises ---

export const LISTENING_EXERCISES: ListeningExercise[] = [
  {
    id: "l1",
    title: "University Library Inquiry",
    scenario:
      "You are listening to a conversation between a student and a librarian at a university. The student is asking about borrowing policies, late fees, and accessing online journals. The librarian explains that students can borrow up to 8 books for 3 weeks, with a fine of $0.50 per day for late returns. Online journals can be accessed through the student portal using their university ID. The library is open Monday to Friday from 8am to 10pm, and weekends from 9am to 6pm.",
    questions: [
      {
        id: "l1q1",
        question: "How many books can a student borrow at once?",
        options: [
          { id: "a", text: "5 books" },
          { id: "b", text: "8 books" },
          { id: "c", text: "10 books" },
          { id: "d", text: "12 books" },
        ],
        correctId: "b",
      },
      {
        id: "l1q2",
        question: "What is the fine for returning books late?",
        options: [
          { id: "a", text: "$0.25 per day" },
          { id: "b", text: "$1.00 per day" },
          { id: "c", text: "$0.50 per day" },
          { id: "d", text: "$0.75 per day" },
        ],
        correctId: "c",
      },
      {
        id: "l1q3",
        question: "How can students access online journals?",
        options: [
          { id: "a", text: "Through a library card" },
          { id: "b", text: "By visiting the library" },
          { id: "c", text: "Through the student portal with university ID" },
          { id: "d", text: "By paying a subscription fee" },
        ],
        correctId: "c",
      },
      {
        id: "l1q4",
        question: "What time does the library close on weekends?",
        options: [
          { id: "a", text: "5pm" },
          { id: "b", text: "8pm" },
          { id: "c", text: "6pm" },
          { id: "d", text: "10pm" },
        ],
        correctId: "c",
      },
      {
        id: "l1q5",
        question: "For how many weeks can books be borrowed?",
        options: [
          { id: "a", text: "1 week" },
          { id: "b", text: "2 weeks" },
          { id: "c", text: "4 weeks" },
          { id: "d", text: "3 weeks" },
        ],
        correctId: "d",
      },
    ],
  },
  {
    id: "l2",
    title: "Museum Tour Guide",
    scenario:
      "You are listening to a tour guide at a natural history museum. The guide explains that the museum was founded in 1892 and houses over 30 million specimens. The current exhibition on dinosaurs features 14 complete skeletons, including a rare T-Rex discovered in Montana in 2005. Tickets cost $15 for adults and $8 for students with valid ID. Photography is allowed in all sections except the gemstone gallery. The museum closes at 5:30pm, with last entry at 4:45pm.",
    questions: [
      {
        id: "l2q1",
        question: "When was the museum founded?",
        options: [
          { id: "a", text: "1882" },
          { id: "b", text: "1892" },
          { id: "c", text: "1902" },
          { id: "d", text: "1912" },
        ],
        correctId: "b",
      },
      {
        id: "l2q2",
        question: "How many complete dinosaur skeletons are in the exhibition?",
        options: [
          { id: "a", text: "10" },
          { id: "b", text: "12" },
          { id: "c", text: "14" },
          { id: "d", text: "16" },
        ],
        correctId: "c",
      },
      {
        id: "l2q3",
        question: "What is the student ticket price?",
        options: [
          { id: "a", text: "$5" },
          { id: "b", text: "$8" },
          { id: "c", text: "$10" },
          { id: "d", text: "$12" },
        ],
        correctId: "b",
      },
      {
        id: "l2q4",
        question: "Where is photography NOT allowed?",
        options: [
          { id: "a", text: "Dinosaur gallery" },
          { id: "b", text: "Main hall" },
          { id: "c", text: "Gemstone gallery" },
          { id: "d", text: "Gift shop" },
        ],
        correctId: "c",
      },
      {
        id: "l2q5",
        question: "What time is last entry to the museum?",
        options: [
          { id: "a", text: "4:30pm" },
          { id: "b", text: "5:00pm" },
          { id: "c", text: "4:45pm" },
          { id: "d", text: "5:15pm" },
        ],
        correctId: "c",
      },
    ],
  },
  {
    id: "l3",
    title: "Apartment Rental Call",
    scenario:
      "You hear a phone conversation between a tenant and a property manager. The apartment is on the 4th floor of a building on Oak Street. Monthly rent is $1,200 including water but excluding electricity and internet. The lease is for 12 months minimum. Pets are allowed but with a $200 deposit. Move-in date is available from March 1st. The apartment has 2 bedrooms, 1 bathroom, and includes a parking space in the basement.",
    questions: [
      {
        id: "l3q1",
        question: "What floor is the apartment on?",
        options: [
          { id: "a", text: "2nd floor" },
          { id: "b", text: "3rd floor" },
          { id: "c", text: "4th floor" },
          { id: "d", text: "5th floor" },
        ],
        correctId: "c",
      },
      {
        id: "l3q2",
        question: "What is included in the monthly rent?",
        options: [
          { id: "a", text: "Electricity" },
          { id: "b", text: "Internet" },
          { id: "c", text: "Water" },
          { id: "d", text: "All utilities" },
        ],
        correctId: "c",
      },
      {
        id: "l3q3",
        question: "What is the minimum lease period?",
        options: [
          { id: "a", text: "6 months" },
          { id: "b", text: "12 months" },
          { id: "c", text: "9 months" },
          { id: "d", text: "18 months" },
        ],
        correctId: "b",
      },
      {
        id: "l3q4",
        question: "How much is the pet deposit?",
        options: [
          { id: "a", text: "$100" },
          { id: "b", text: "$150" },
          { id: "c", text: "$250" },
          { id: "d", text: "$200" },
        ],
        correctId: "d",
      },
      {
        id: "l3q5",
        question: "How many bedrooms does the apartment have?",
        options: [
          { id: "a", text: "1" },
          { id: "b", text: "2" },
          { id: "c", text: "3" },
          { id: "d", text: "4" },
        ],
        correctId: "b",
      },
    ],
  },
]

// --- Reading Exercises ---

export const READING_EXERCISES: ReadingExercise[] = [
  {
    id: "r1",
    title: "The Impact of Social Media on Education",
    passage: `Social media platforms have transformed the way students learn and interact with educational content. A recent study conducted by the University of Melbourne found that 72% of students use social media for academic purposes at least once a week. Platforms like YouTube serve as supplementary learning tools, with educational channels receiving over 500 million views daily worldwide.

However, the relationship between social media and academic performance remains complex. Research published in the Journal of Educational Psychology shows that while moderate use (under 2 hours daily) correlates with improved collaboration skills, excessive use is linked to decreased attention spans and lower grades. Students who limit their social media to educational content report 15% higher satisfaction with their learning outcomes.

Universities are increasingly integrating social media into their curricula. Stanford University launched a digital literacy program in 2023 that teaches students to critically evaluate online sources. The program has shown a 23% improvement in students' ability to distinguish credible information from misinformation. Educators argue that rather than banning social media, teaching responsible usage is the key to harnessing its educational potential.`,
    questions: [
      {
        id: "r1q1",
        question: "What percentage of students use social media for academic purposes weekly?",
        options: [
          { id: "a", text: "62%" },
          { id: "b", text: "72%" },
          { id: "c", text: "82%" },
          { id: "d", text: "52%" },
        ],
        correctId: "b",
      },
      {
        id: "r1q2",
        question: "What is the daily view count for educational YouTube channels worldwide?",
        options: [
          { id: "a", text: "100 million" },
          { id: "b", text: "250 million" },
          { id: "c", text: "500 million" },
          { id: "d", text: "1 billion" },
        ],
        correctId: "c",
      },
      {
        id: "r1q3",
        question: "What does research show about moderate social media use (under 2 hours)?",
        options: [
          { id: "a", text: "It decreases motivation" },
          { id: "b", text: "It improves collaboration skills" },
          { id: "c", text: "It has no effect" },
          { id: "d", text: "It lowers grades" },
        ],
        correctId: "b",
      },
      {
        id: "r1q4",
        question: "What improvement did Stanford's digital literacy program show?",
        options: [
          { id: "a", text: "15% improvement in grades" },
          { id: "b", text: "23% improvement in evaluating credible information" },
          { id: "c", text: "30% improvement in attention span" },
          { id: "d", text: "10% improvement in social skills" },
        ],
        correctId: "b",
      },
      {
        id: "r1q5",
        question: "What do educators argue about social media in education?",
        options: [
          { id: "a", text: "It should be completely banned" },
          { id: "b", text: "It should only be used at home" },
          { id: "c", text: "Teaching responsible usage is key" },
          { id: "d", text: "Only teachers should use it" },
        ],
        correctId: "c",
      },
    ],
  },
  {
    id: "r2",
    title: "Renewable Energy in Developing Nations",
    passage: `The adoption of renewable energy in developing countries has accelerated dramatically over the past decade. According to the International Renewable Energy Agency (IRENA), developing nations now account for 53% of global renewable energy capacity additions. Solar energy has been the biggest driver, with costs falling by 89% since 2010.

India exemplifies this trend, having installed 170 gigawatts of renewable capacity by 2024. The country aims to reach 500 gigawatts by 2030, which would make it the world's third-largest producer. Off-grid solar solutions have brought electricity to over 100 million people in rural areas across Africa and South Asia who previously had no access.

Despite progress, challenges remain. Energy storage technology is still expensive, and many developing countries lack the grid infrastructure to distribute renewable power efficiently. The World Bank estimates that $4 trillion in investment is needed over the next decade to achieve universal energy access. International cooperation and technology transfer from developed nations are considered essential for bridging this gap.`,
    questions: [
      {
        id: "r2q1",
        question: "What percentage of global renewable capacity additions come from developing nations?",
        options: [
          { id: "a", text: "43%" },
          { id: "b", text: "53%" },
          { id: "c", text: "63%" },
          { id: "d", text: "73%" },
        ],
        correctId: "b",
      },
      {
        id: "r2q2",
        question: "By how much have solar energy costs fallen since 2010?",
        options: [
          { id: "a", text: "79%" },
          { id: "b", text: "85%" },
          { id: "c", text: "89%" },
          { id: "d", text: "92%" },
        ],
        correctId: "c",
      },
      {
        id: "r2q3",
        question: "What is India's renewable capacity target for 2030?",
        options: [
          { id: "a", text: "300 GW" },
          { id: "b", text: "400 GW" },
          { id: "c", text: "500 GW" },
          { id: "d", text: "600 GW" },
        ],
        correctId: "c",
      },
      {
        id: "r2q4",
        question: "How many people have gained electricity access through off-grid solar?",
        options: [
          { id: "a", text: "50 million" },
          { id: "b", text: "75 million" },
          { id: "c", text: "100 million" },
          { id: "d", text: "150 million" },
        ],
        correctId: "c",
      },
      {
        id: "r2q5",
        question: "How much investment does the World Bank estimate is needed?",
        options: [
          { id: "a", text: "$2 trillion" },
          { id: "b", text: "$3 trillion" },
          { id: "c", text: "$4 trillion" },
          { id: "d", text: "$5 trillion" },
        ],
        correctId: "c",
      },
    ],
  },
  {
    id: "r3",
    title: "The Science of Sleep",
    passage: `Sleep is one of the most fundamental biological processes, yet modern lifestyles have significantly disrupted natural sleep patterns. The National Sleep Foundation recommends that adults get between 7 and 9 hours of sleep per night. However, studies show that 35% of adults in developed countries regularly sleep less than 7 hours.

The consequences of sleep deprivation are well-documented. Research from Harvard Medical School reveals that chronic sleep loss increases the risk of heart disease by 48%, diabetes by 37%, and significantly impairs cognitive function. Short-term sleep deprivation can reduce reaction times by up to 300%, making it comparable to driving while intoxicated.

Emerging research highlights the role of circadian rhythms in optimising sleep quality. Exposure to blue light from screens in the evening suppresses melatonin production by up to 50%, delaying the onset of sleep. Sleep scientists recommend establishing a consistent sleep schedule, reducing screen time 90 minutes before bed, and maintaining a bedroom temperature of 18-20 degrees Celsius for optimal sleep quality.`,
    questions: [
      {
        id: "r3q1",
        question: "How many hours of sleep does the National Sleep Foundation recommend for adults?",
        options: [
          { id: "a", text: "6-8 hours" },
          { id: "b", text: "7-9 hours" },
          { id: "c", text: "8-10 hours" },
          { id: "d", text: "5-7 hours" },
        ],
        correctId: "b",
      },
      {
        id: "r3q2",
        question: "By how much does chronic sleep loss increase heart disease risk?",
        options: [
          { id: "a", text: "28%" },
          { id: "b", text: "38%" },
          { id: "c", text: "48%" },
          { id: "d", text: "58%" },
        ],
        correctId: "c",
      },
      {
        id: "r3q3",
        question: "How much can sleep deprivation reduce reaction times?",
        options: [
          { id: "a", text: "100%" },
          { id: "b", text: "200%" },
          { id: "c", text: "300%" },
          { id: "d", text: "400%" },
        ],
        correctId: "c",
      },
      {
        id: "r3q4",
        question: "By how much does blue light suppress melatonin production?",
        options: [
          { id: "a", text: "25%" },
          { id: "b", text: "35%" },
          { id: "c", text: "50%" },
          { id: "d", text: "60%" },
        ],
        correctId: "c",
      },
      {
        id: "r3q5",
        question: "What bedroom temperature is recommended for optimal sleep?",
        options: [
          { id: "a", text: "15-17°C" },
          { id: "b", text: "18-20°C" },
          { id: "c", text: "21-23°C" },
          { id: "d", text: "20-22°C" },
        ],
        correctId: "b",
      },
    ],
  },
]

// --- Writing Prompts ---

export const WRITING_PROMPTS: WritingPrompt[] = [
  {
    id: "w1",
    title: "Technology in Education",
    taskType: "task2",
    prompt:
      "Some people believe that technology has made education more accessible and effective, while others argue it has created new problems such as distraction and inequality. Discuss both views and give your own opinion.",
    tips: [
      "Aim for at least 250 words",
      "Include an introduction, 2-3 body paragraphs, and a conclusion",
      "Use linking words: however, moreover, furthermore, in contrast",
      "Give specific examples to support your points",
    ],
    minWords: 250,
  },
  {
    id: "w2",
    title: "Urbanisation Challenges",
    taskType: "task2",
    prompt:
      "In many countries, the proportion of older people is steadily increasing. What problems will this cause for individuals and society? Suggest some measures that could be taken to reduce the impact of ageing populations.",
    tips: [
      "Identify 2-3 clear problems and 2-3 practical solutions",
      "Use formal academic language",
      "Provide real-world examples where possible",
      "Structure: Introduction - Problems - Solutions - Conclusion",
    ],
    minWords: 250,
  },
  {
    id: "w3",
    title: "Environment vs Economy",
    taskType: "task2",
    prompt:
      "Some people think that economic progress is the most important goal for developing countries, while others believe that protecting the environment should be given priority. Discuss both views and give your opinion.",
    tips: [
      "Present both sides fairly before giving your opinion",
      "Use topic sentences at the start of each paragraph",
      "Include a clear thesis statement in your introduction",
      "Conclude by restating your position with a forward-looking statement",
    ],
    minWords: 250,
  },
]

// --- Speaking Topics ---

export const SPEAKING_TOPICS: SpeakingTopic[] = [
  {
    id: "s1",
    title: "A Place You Would Like to Visit",
    cueCard:
      "Describe a place you would like to visit in the future. You should say: where the place is, how you know about it, what you would like to do there, and explain why you want to visit this place.",
    followUpQuestions: [
      "What kind of places do people in your country like to visit?",
      "Do you think tourism has changed in recent years?",
      "How important is it to travel to understand other cultures?",
    ],
    thinkTime: 60,
    speakTime: 120,
  },
  {
    id: "s2",
    title: "A Skill You Would Like to Learn",
    cueCard:
      "Describe a skill you would like to learn. You should say: what the skill is, how you would learn it, why you want to learn it, and explain how this skill would benefit you.",
    followUpQuestions: [
      "What skills are most valued in your country's job market?",
      "Do you think schools teach enough practical skills?",
      "How has the internet changed the way people learn new skills?",
    ],
    thinkTime: 60,
    speakTime: 120,
  },
  {
    id: "s3",
    title: "An Important Decision You Made",
    cueCard:
      "Describe an important decision you made recently. You should say: what the decision was, when you made it, how you made the decision, and explain how you felt about the result.",
    followUpQuestions: [
      "Do young people make decisions differently from older people?",
      "How do you think technology influences our decision-making?",
      "Is it better to make decisions quickly or take time to think?",
    ],
    thinkTime: 60,
    speakTime: 120,
  },
]

// --- Scoring Utilities ---

export function mcqToBand(correct: number, total: number): number {
  const pct = correct / total
  // IELTS-style mapping
  if (pct >= 0.95) return 9.0
  if (pct >= 0.87) return 8.5
  if (pct >= 0.8) return 8.0
  if (pct >= 0.73) return 7.5
  if (pct >= 0.6) return 7.0
  if (pct >= 0.5) return 6.5
  if (pct >= 0.4) return 6.0
  if (pct >= 0.33) return 5.5
  if (pct >= 0.25) return 5.0
  if (pct >= 0.15) return 4.5
  return 4.0
}

export function scoreWriting(text: string): { band: number; feedback: string[] } {
  const words = text.trim().split(/\s+/).filter(Boolean)
  const wordCount = words.length
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0)
  const paragraphs = text.split(/\n\n+/).filter((p) => p.trim().length > 0)
  const feedback: string[] = []
  let score = 5.0

  // Word count scoring
  if (wordCount >= 250) {
    score += 1.0
    feedback.push(`Good length: ${wordCount} words (target 250+)`)
  } else if (wordCount >= 200) {
    score += 0.5
    feedback.push(`Slightly short: ${wordCount} words (target 250+)`)
  } else {
    feedback.push(`Too short: ${wordCount} words. Aim for at least 250 words.`)
  }

  // Paragraph structure
  if (paragraphs.length >= 4) {
    score += 1.0
    feedback.push(`Well-structured: ${paragraphs.length} paragraphs`)
  } else if (paragraphs.length >= 3) {
    score += 0.5
    feedback.push(`Decent structure: ${paragraphs.length} paragraphs. Try for 4+.`)
  } else {
    feedback.push(`Needs more structure: only ${paragraphs.length} paragraph(s). Use 4+ paragraphs.`)
  }

  // Sentence variety
  const avgSentenceLen = wordCount / Math.max(sentences.length, 1)
  if (avgSentenceLen >= 12 && avgSentenceLen <= 25) {
    score += 0.5
    feedback.push("Good sentence variety")
  } else if (avgSentenceLen < 12) {
    feedback.push("Sentences may be too short. Try combining ideas.")
  } else {
    feedback.push("Some sentences are very long. Consider breaking them up.")
  }

  // Linking words check
  const linkers = ["however", "moreover", "furthermore", "in addition", "in contrast", "therefore", "consequently", "nevertheless", "although", "despite"]
  const linkerCount = linkers.filter((l) => text.toLowerCase().includes(l)).length
  if (linkerCount >= 3) {
    score += 0.5
    feedback.push(`Good use of linking words (${linkerCount} found)`)
  } else {
    feedback.push("Try using more linking words: however, moreover, furthermore, etc.")
  }

  return { band: Math.min(Math.round(score * 2) / 2, 9.0), feedback }
}

export function getRandomExercise<T>(exercises: T[]): T {
  return exercises[Math.floor(Math.random() * exercises.length)]
}
