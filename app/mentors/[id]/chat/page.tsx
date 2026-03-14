"use client"

import { useState, useRef, useEffect } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { Navigation } from "@/components/guidely/navigation"
import { mentors } from "@/lib/mock-data"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Send, Phone, MoreVertical, ArrowLeft, Lightbulb, Calendar,
} from "lucide-react"

interface Message {
  id: string
  role: "user" | "mentor"
  text: string
  time: string
}

function formatTime(date: Date) {
  return date.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true })
}

// Keyword-based demo responses per specialization
const specializationResponses: Record<
  string,
  Array<{ keywords: string[]; text: string }>
> = {
  "Engineering & JEE Guidance": [
    {
      keywords: ["hello", "hi", "hey", "namaste"],
      text: "Hi! Great to connect with you. I'm here to help you navigate JEE preparation and engineering career choices. What's on your mind today?",
    },
    {
      keywords: ["stream", "pcm", "class 10", "after 10", "which stream", "choose stream"],
      text: "For Engineering, PCM (Physics + Chemistry + Mathematics) in Class 11 is the right choice. If you enjoy logical problem-solving and have good Maths fundamentals, this is your path! I'd suggest starting JEE-oriented practice alongside your board syllabus from Class 11 itself — that one-year head start makes a big difference.",
    },
    {
      keywords: ["jee", "iit", "preparation", "how to prepare", "strategy", "crack jee"],
      text: "JEE strategy that works:\n1. Master NCERT completely for concepts\n2. Physics → HC Verma + DC Pandey\n3. Chemistry → NCERT + MS Chauhan (Organic)\n4. Maths → RD Sharma → Arihant\n5. Solve last 10 years' papers\n6. Take 1 full mock test every week\n\nDaily target: 6–8 hrs focused study. What class are you in right now?",
    },
    {
      keywords: ["college", "iit", "nit", "iiit", "rank", "admission", "cutoff"],
      text: "Rank-wise college expectations:\n• IIT Bombay/Delhi/Madras CSE → AIR under 100–200\n• Other IIT branches → AIR under 5,000\n• Top NITs (CS/ECE) → AIR 5,000–20,000\n• State NITs → AIR 20,000–80,000\n\nJoSAA counseling handles seat allotment after JEE. What's your current mock test rank?",
    },
    {
      keywords: ["syllabus", "topics", "important", "weightage"],
      text: "High-weightage JEE topics:\nPhysics: Mechanics (25%), Electromagnetism (20%), Optics (15%)\nChemistry: Organic (35%), Physical (35%), Inorganic (30%)\nMaths: Calculus (20%), Coordinate Geometry (20%), Algebra (20%)\n\nSpend extra time on Organic Chemistry — it's the most scoring yet often neglected. What's your weakest subject?",
    },
    {
      keywords: ["time", "months", "year", "how long", "duration"],
      text: "Ideal JEE timeline:\n• 2 years (Class 11–12): Best results, steady pace\n• 1 year: Intense but doable with 8+ hours/day\n• Dropper year: Very achievable with correct strategy\n\nConsistency > Intensity. 5 focused hours daily beats 12 distracted hours. Where are you in your preparation?",
    },
    {
      keywords: ["fee", "cost", "price", "charge", "session", "paid"],
      text: "My guidance sessions are completely FREE! I believe every student deserves quality mentoring regardless of their financial background. You can also book a 45-min video session for a personalized roadmap. Just click 'Book' on my profile!",
    },
  ],
  "Medical Career Guidance": [
    {
      keywords: ["hello", "hi", "hey"],
      text: "Hello! I'm glad you reached out. As a NEET mentor from AIIMS Delhi, I'm here to guide you through medical career preparation. How can I help you today?",
    },
    {
      keywords: ["stream", "pcb", "class 10", "after 10", "which stream", "choose"],
      text: "For Medicine, you need PCB (Physics + Chemistry + Biology) in Class 11. If you're passionate about biology and patient care, this is the path. NEET preparation needs to start from Class 11 itself — Biology NCERT should become your daily companion!",
    },
    {
      keywords: ["neet", "preparation", "strategy", "how to prepare", "crack neet"],
      text: "NEET-winning strategy:\n1. Biology (360/720 marks) — Read NCERT word-for-word, 5+ times\n2. Chemistry — NCERT + MCQ practice\n3. Physics — NCERT + H.C. Verma basics\n4. Daily: 80–100 MCQs minimum\n5. Take a full mock test every Sunday\n\nBiology NCERT is your bible — every diagram, every line matters in NEET. What class are you in?",
    },
    {
      keywords: ["college", "aiims", "mbbs", "rank", "cutoff", "admission"],
      text: "NEET rank benchmarks:\n• AIIMS Delhi → AIR under 50\n• All AIIMS campuses → AIR under 1,000\n• Top government MBBS → AIR under 10,000\n• Private MBBS (good colleges) → AIR 50,000–3,00,000\n\nAim for AIR under 5,000 to have strong government college options. Is your target government or private college?",
    },
    {
      keywords: ["biology", "ncert", "zoology", "botany", "study"],
      text: "NEET Biology chapter priority:\nClass 12 (more weight): Reproduction, Genetics & Evolution, Biology in Human Welfare, Biotechnology, Ecology\nClass 11: Structural Organisation, Cell Biology, Plant Physiology, Human Physiology\n\nRead NCERT thoroughly, make flashcards for diagrams, and revise weekly. Biology is the game-changer in NEET!",
    },
    {
      keywords: ["fee", "cost", "charge", "session", "price"],
      text: "My NEET mentoring sessions are ₹200/session (45 minutes). I provide personalized study plans, doubt clearing, mock test analysis, and motivation support. Monthly packages at ₹500 (3 sessions) are also available. Book a session to start your AIIMS journey!",
    },
  ],
  "Commerce & CA Preparation": [
    {
      keywords: ["hello", "hi", "hey"],
      text: "Hi! Welcome. I'm a qualified CA and SRCC alumna here to guide you through commerce careers and CA preparation. What would you like to know?",
    },
    {
      keywords: ["stream", "commerce", "class 10", "after 10", "choose"],
      text: "Commerce is a great choice if you enjoy numbers, business, and economics! With Commerce, you can pursue CA (one of India's most respected qualifications), MBA, Banking, Stock Markets, or Finance. Accountancy and Business Studies are the key subjects. Do you have a specific career in mind?",
    },
    {
      keywords: ["ca", "chartered accountant", "foundation", "exam", "how to become ca"],
      text: "CA journey:\n1. CA Foundation (4–6 months after Class 12)\n2. CA Intermediate (8 months, 2 groups)\n3. CA Final (3 years articleship + exam)\n\nFor Foundation: Focus on Accounts (Paper 1 — highest weightage), Business Law, and Maths. Use only ICAI study material + past 5 years' papers. Pass rate is ~30% — discipline is everything!",
    },
    {
      keywords: ["college", "bcom", "du", "cuet", "after 12"],
      text: "Top Commerce colleges:\n• SRCC Delhi — India's #1 for B.Com (Hons)\n• LSR, Hansraj, Kamala Nehru (DU)\n• NMIMS Mumbai, Symbiosis Pune\n• Christ University Bangalore\n\nAll require CUET scores now. CUET prep mirrors Class 11–12 content — start early! CA Foundation can be attempted alongside B.Com too.",
    },
    {
      keywords: ["fee", "cost", "charge", "session", "price"],
      text: "My Commerce & CA guidance sessions are ₹150/session (45 minutes). I help with CA exam strategy, specific topic doubts, college selection, and career planning. Affordable monthly packages also available. Let's build your path to becoming a Chartered Accountant!",
    },
  ],
  "Software & AI Careers": [
    {
      keywords: ["hello", "hi", "hey"],
      text: "Hey! Great to connect. As a Google engineer and IIT Bombay alumnus, I help students break into top tech companies. What aspect of a tech career can I guide you on?",
    },
    {
      keywords: ["start", "begin", "how to start", "beginner", "programming", "coding", "learn"],
      text: "Tech career roadmap for beginners:\n1. Pick ONE language: Python (most versatile) or JavaScript (web dev)\n2. Learn fundamentals: variables, loops, functions, OOP\n3. Build 2–3 small projects immediately\n4. Start DSA (Data Structures & Algorithms) after basics\n5. Create GitHub profile early\n\nConsistency > Perfection. Code every single day, even if for 30 minutes. What's your goal — web dev, AI, or corporate tech?",
    },
    {
      keywords: ["ai", "ml", "machine learning", "data science", "artificial intelligence"],
      text: "AI/ML Career Path:\n1. Python mastery (3 months)\n2. Math: Linear Algebra, Calculus, Probability & Statistics (2 months)\n3. NumPy, Pandas, Matplotlib (1 month)\n4. Scikit-learn → complete 3 ML projects (2 months)\n5. TensorFlow or PyTorch for Deep Learning (3 months)\n6. Kaggle competitions + Hugging Face projects\n\nTimeline: 12–18 months to become job-ready. The demand for AI engineers is exploding right now!",
    },
    {
      keywords: ["placement", "interview", "company", "salary", "package", "job", "faang", "google"],
      text: "Top tech company interviews test:\n• DSA (LeetCode — solve 150+ problems)\n• System Design (for senior roles)\n• OOPs and CS fundamentals\n• Problem-solving under pressure\n\nFANG interview prep takes 3–6 months of consistent practice. Starting salary at Google/Amazon: ₹25–50 LPA. Which company is your dream?",
    },
    {
      keywords: ["iit", "college", "cse", "computer science", "degree"],
      text: "Top CSE colleges: IIT Bombay/Delhi/Madras (JEE Advanced), BITS Pilani (BITSAT), NIT Trichy/Warangal (JEE Main), DTU Delhi. However, in tech, skills > college brand. Many top engineers at Google/Amazon are from tier-2 colleges with exceptional skills. Build projects and GitHub portfolio from Day 1!",
    },
    {
      keywords: ["fee", "cost", "charge", "session", "price"],
      text: "My tech career coaching sessions are ₹300/session (60 minutes). I do mock technical interviews, code reviews, career roadmap planning, and resume reviews for product companies. This investment pays off — one session can save you 6 months of working in the wrong direction!",
    },
  ],
  "Student Mental Health & Stress": [
    {
      keywords: ["hello", "hi", "hey"],
      text: "Hi, I'm glad you reached out. Taking this step shows a lot of self-awareness and courage. I'm here to listen and support you. How are you feeling today?",
    },
    {
      keywords: ["stress", "anxiety", "pressure", "overwhelmed", "mental", "panic"],
      text: "I hear you — exam pressure can feel crushing. Let's work through this together.\n\nImmediately:\n• Take 5 slow deep breaths (in for 4 counts, out for 6)\n• Break today into just 3 small goals\n• Keep phone away during study time\n\nLong term:\n• Fixed sleep schedule (7–8 hours)\n• 30 min daily walk or exercise\n• Talk to someone you trust about how you feel\n\nWhat's the biggest source of stress for you right now?",
    },
    {
      keywords: ["study", "focus", "concentrate", "distraction", "can't focus"],
      text: "Focus issues are incredibly common — you're not alone. Try the Pomodoro Technique: 25 minutes of focused study + 5 minute break. Keep your phone in another room. Study during YOUR peak hours — some people work best mornings, others at night.\n\nSet micro-goals: 'I'll complete 10 MCQs in 20 minutes' rather than 'I'll study 5 hours'. Small wins rebuild motivation. What time of day do you usually study?",
    },
    {
      keywords: ["motivation", "lost", "helpless", "direction", "confused", "no motivation"],
      text: "Feeling lost is genuinely painful, but it's also the starting point of real clarity. Try this: Write down 3 activities where you lose track of time. Those are clues to your natural strengths.\n\nAlso remember — you don't need to have your entire future figured out right now. Millions of successful people found their path gradually. You're doing better than you think. Shall we talk about what specifically feels unclear?",
    },
    {
      keywords: ["parent", "family", "pressure", "expectation", "comparison"],
      text: "Family pressure is one of the toughest forms of stress because it comes from people you love. First — your parents' expectations come from their care for you.\n\nTry having a calm, 1-on-1 conversation (not during an argument) where you share your actual interests and strengths with specific examples. I help students prepare for these difficult conversations too. Would you like to talk through how to approach this?",
    },
    {
      keywords: ["sleep", "insomnia", "can't sleep", "tired", "exhausted"],
      text: "Poor sleep seriously impacts exam performance AND mental health. Sleep hygiene tips:\n• No screen 45 min before bed\n• Same bedtime every day (even weekends)\n• Cool, dark room\n• Write tomorrow's tasks at night (clears mental clutter)\n• No caffeine after 5 PM\n\nIf insomnia persists for weeks, it's worth seeing a doctor. How many hours are you currently sleeping?",
    },
    {
      keywords: ["fee", "cost", "charge", "session", "free"],
      text: "My wellness counseling sessions are completely FREE! Mental health support should be accessible to every student without financial barriers. Sessions are private and fully confidential — nothing you share goes further. Book a session anytime — I'm here for you.",
    },
  ],
  "Civil Services Preparation": [
    {
      keywords: ["hello", "hi", "hey"],
      text: "Hello! As an IAS officer turned mentor, I'm passionate about guiding UPSC aspirants with realistic, structured preparation advice. What aspect of Civil Services can I help you with today?",
    },
    {
      keywords: ["upsc", "ias", "start", "how to start", "preparation", "beginner", "strategy"],
      text: "UPSC 3-step start:\n1. Read NCERTs (Class 6–12) for History, Geography, Polity, Economics, Science — build strong foundations\n2. Get standard books: Laxmikanth (Polity), Bipin Chandra (Modern History), Atlas by Oxford, Economic Survey\n3. Read The Hindu every day + make current affairs notes\n\nTimeline: 1–3 years. Starting early gives you an enormous edge. What's your current academic background?",
    },
    {
      keywords: ["optional", "subject", "choose", "optional subject", "which optional"],
      text: "Optional subject (500 marks in Mains) can make or break your rank. Key factors:\n• Your genuine interest and background\n• Scoring potential (Anthropology, Geography, Sociology score well)\n• Quality coaching/material availability\n• Peer group and community\n\nTop-picked optionals: Anthropology, Geography, Political Science, Sociology, History. Avoid choosing based on peer pressure — pick what YOU can study for 3 years. What's your academic background?",
    },
    {
      keywords: ["current affairs", "newspaper", "news", "the hindu"],
      text: "Current affairs strategy:\n• Daily: The Hindu (national/international pages only, skip cricket!)\n• Monthly: Vision IAS/Insights newsletter, Yojana magazine\n• Make short notes monthly — don't save for later\n• Link current events to GS syllabus topics\n\nCurrent affairs is tested in BOTH Prelims and Mains. 3 months of sincere reading is when most aspirants notice progress. Start today, not later!",
    },
    {
      keywords: ["mains", "essay", "answer writing", "gs", "general studies"],
      text: "Answer writing is where most students lose marks. Key tips:\n• Structure: Introduction + Body (3–4 key points) + Conclusion\n• Attempt answer writing daily from Day 1, even if imperfect\n• 150-word answers in 7 min, 250-word in 12 min\n• Use diagrams, flowcharts where relevant\n• Quote committees/reports/data for GS answers\n\nJoin a test series 6 months before Mains. Want me to review a sample answer?",
    },
    {
      keywords: ["fee", "cost", "charge", "session", "price"],
      text: "My UPSC guidance sessions are ₹250/session (60 minutes). I provide personalized study plans, optional subject selection, answer writing feedback, and interview mock practice. Given the long UPSC journey, structured mentoring from early on is extremely valuable!",
    },
  ],
}

function getResponse(specialization: string, message: string): string {
  const lower = message.toLowerCase()
  const responses = specializationResponses[specialization] ?? []
  for (const r of responses) {
    if (r.keywords.some((k) => lower.includes(k))) {
      return r.text
    }
  }
  return `Thank you for your question! As a ${specialization} mentor, I'd like to give you the most accurate guidance possible. Could you share a bit more context — your current class/year, specific goals, and what challenge you're facing? The more detail you share, the more personalized my advice will be!`
}

const quickQuestions: Record<string, string[]> = {
  "Engineering & JEE Guidance": [
    "How do I crack JEE?",
    "Which stream after class 10?",
    "IIT vs NIT — which is better?",
    "Best coaching for JEE?",
    "How to study Mathematics for JEE?",
  ],
  "Medical Career Guidance": [
    "How to prepare for NEET?",
    "NEET Biology strategy?",
    "Which college for MBBS?",
    "How many attempts for NEET?",
    "AIIMS vs private medical college?",
  ],
  "Commerce & CA Preparation": [
    "How to become a CA?",
    "CA Foundation syllabus?",
    "Best commerce colleges in India?",
    "CA vs MBA — which is better?",
    "How to prepare for CUET Commerce?",
  ],
  "Software & AI Careers": [
    "How to start coding?",
    "Best language to learn first?",
    "How to get into Google?",
    "AI/ML career roadmap?",
    "How to prepare for placements?",
  ],
  "Student Mental Health & Stress": [
    "How to manage exam stress?",
    "Tips to improve focus?",
    "Dealing with parental pressure?",
    "How to stay motivated?",
    "Sleep tips during exams?",
  ],
  "Civil Services Preparation": [
    "How to start UPSC prep?",
    "Which optional to choose?",
    "How to read The Hindu for UPSC?",
    "UPSC Mains answer writing tips?",
    "Books for UPSC preparation?",
  ],
}

function getInitials(name: string) {
  return name
    .replace("Dr. ", "")
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase()
}

const initailsBg: Record<string, string> = {
  "Engineering & JEE Guidance": "bg-blue-100 text-blue-700",
  "Medical Career Guidance": "bg-green-100 text-green-700",
  "Commerce & CA Preparation": "bg-amber-100 text-amber-700",
  "Software & AI Careers": "bg-purple-100 text-purple-700",
  "Student Mental Health & Stress": "bg-teal-100 text-teal-700",
  "Civil Services Preparation": "bg-orange-100 text-orange-700",
}

const proTips: Record<string, string> = {
  "Engineering & JEE Guidance": "Solve at least 3 JEE problems daily — consistency compounds over months.",
  "Medical Career Guidance": "Revise NCERT Biology Chapter summaries every weekend for best retention.",
  "Commerce & CA Preparation": "Practice ICAI past papers — 70% of CA Foundation questions follow recurring patterns.",
  "Software & AI Careers": "Build a real project every month. Employers look at GitHub, not just degrees.",
  "Student Mental Health & Stress": "Take 10 deep breaths before starting any study session — it primes your brain for focus.",
  "Civil Services Preparation": "Make 1-page notes for each NCERT chapter. Revision speed is a key UPSC advantage.",
}

export default function MentorChatPage() {
  const params = useParams()
  const mentorId = params.id as string
  const mentor = mentors.find((m) => m.id === mentorId)

  const now = new Date()
  const baseTime = (offsetMin: number) => {
    const d = new Date(now.getTime() - offsetMin * 60 * 1000)
    return formatTime(d)
  }

  const [messages, setMessages] = useState<Message[]>(() => {
    if (!mentor) return []
    return [
      {
        id: "w1",
        role: "mentor",
        text: `Hi! Thanks for reaching out. I'm ${mentor.name}, ${mentor.title}. How can I help you today?`,
        time: baseTime(4),
      },
      {
        id: "w2",
        role: "user",
        text: "Hello! I'm looking for some guidance on my career and studies.",
        time: baseTime(3),
      },
      {
        id: "w3",
        role: "mentor",
        text: `Of course! I'm here to help. I specialize in ${mentor.specialization}, and I've helped hundreds of students just like you. Feel free to ask me anything — whether it's about preparation strategy, colleges, career paths, or any doubts you have.`,
        time: baseTime(2),
      },
    ]
  })

  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isTyping])

  const sendMessage = (text: string) => {
    if (!text.trim() || !mentor) return

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      text: text.trim(),
      time: formatTime(new Date()),
    }
    setMessages((prev) => [...prev, userMsg])
    setInput("")
    setIsTyping(true)

    setTimeout(() => {
      const responseText = getResponse(mentor.specialization, text)
      const mentorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "mentor",
        text: responseText,
        time: formatTime(new Date()),
      }
      setMessages((prev) => [...prev, mentorMsg])
      setIsTyping(false)
    }, 1200 + Math.random() * 800)
  }

  if (!mentor) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center h-[60vh] flex-col gap-4">
          <p className="text-muted-foreground">Mentor not found.</p>
          <Link href="/mentors">
            <Button variant="outline" className="rounded-xl bg-transparent">
              Back to Mentors
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  const questions = quickQuestions[mentor.specialization] ?? []
  const proTip = proTips[mentor.specialization] ?? "Consistency is the key to success in any field."

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />

      {/* Chat Container */}
      <div className="flex-1 flex flex-col max-w-3xl mx-auto w-full px-4 lg:px-6 py-4 lg:py-6">

        {/* Mentor Header Card */}
        <div className="soft-card rounded-2xl p-4 mb-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${
                initailsBg[mentor.specialization] ?? "bg-primary/15 text-primary"
              }`}
            >
              {getInitials(mentor.name)}
            </div>
            <div>
              <h2 className="font-serif font-bold text-foreground leading-tight">{mentor.name}</h2>
              <p className="text-xs text-muted-foreground">{mentor.specialization}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-xs font-medium text-green-600 bg-green-50 border border-green-200 px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
              Online
            </span>
            <Link href={`/mentors/${mentor.id}/book`}>
              <Button
                variant="ghost"
                size="icon"
                className="text-muted-foreground hover:text-foreground bg-transparent w-8 h-8"
                title="Book a session"
              >
                <Phone className="w-4 h-4" />
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-foreground bg-transparent w-8 h-8"
            >
              <MoreVertical className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Messages */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto flex flex-col gap-4 pb-2"
          style={{ minHeight: 0 }}
        >
          <ScrollArea className="flex-1">
            <div className="flex flex-col gap-4 py-2">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.role === "mentor" && (
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-1 ${
                        initailsBg[mentor.specialization] ?? "bg-primary/15 text-primary"
                      }`}
                    >
                      {getInitials(mentor.name)}
                    </div>
                  )}
                  <div className={`max-w-[78%] ${msg.role === "user" ? "items-end" : "items-start"} flex flex-col`}>
                    <div
                      className={`rounded-2xl p-4 ${
                        msg.role === "user"
                          ? "bg-primary text-primary-foreground rounded-tr-md"
                          : "soft-card rounded-tl-md"
                      }`}
                    >
                      <p className="text-sm leading-relaxed whitespace-pre-line">{msg.text}</p>
                    </div>
                    <span className="text-xs text-muted-foreground mt-1 px-1">{msg.time}</span>
                  </div>
                  {msg.role === "user" && (
                    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center shrink-0 mt-1 text-xs font-bold text-muted-foreground">
                      You
                    </div>
                  )}
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex gap-3 justify-start">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-1 ${
                      initailsBg[mentor.specialization] ?? "bg-primary/15 text-primary"
                    }`}
                  >
                    {getInitials(mentor.name)}
                  </div>
                  <div className="soft-card rounded-2xl rounded-tl-md p-4">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-bounce [animation-delay:0ms]" />
                      <span className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-bounce [animation-delay:150ms]" />
                      <span className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-bounce [animation-delay:300ms]" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
        </div>

        {/* Pro Tip */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl px-4 py-3 mb-4 flex items-start gap-2.5">
          <Lightbulb className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
          <div>
            <p className="text-xs font-semibold text-blue-700 mb-0.5">Pro Tip</p>
            <p className="text-xs text-blue-600 leading-relaxed">
              {proTip}{" "}
              <Link
                href={`/mentors/${mentor.id}/book`}
                className="font-medium underline underline-offset-2"
              >
                Book a video session for deeper guidance.
              </Link>
            </p>
          </div>
        </div>

        {/* Quick Questions */}
        {questions.length > 0 && (
          <div className="mb-3">
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
              {questions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="whitespace-nowrap text-xs px-3 py-1.5 rounded-full border border-border text-muted-foreground hover:border-primary/50 hover:text-foreground hover:bg-primary/5 transition-all bg-card shrink-0"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault()
            sendMessage(input)
          }}
          className="flex items-center gap-3"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your question here..."
            className="flex-1 bg-card border-border rounded-full px-5 py-3 h-11"
          />
          <Button
            type="submit"
            size="icon"
            disabled={!input.trim() || isTyping}
            className="bg-primary hover:bg-primary/90 disabled:opacity-50 text-primary-foreground rounded-full w-10 h-10 shrink-0"
          >
            <Send className="w-4 h-4" />
          </Button>
        </form>

        {/* Back Link */}
        <div className="text-center mt-4">
          <Link
            href="/mentors"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Mentors
          </Link>
          <span className="mx-3 text-muted-foreground/30">|</span>
          <Link
            href={`/mentors/${mentor.id}/book`}
            className="inline-flex items-center gap-1.5 text-sm text-primary hover:text-primary/80 transition-colors"
          >
            <Calendar className="w-3.5 h-3.5" />
            Book a Session
          </Link>
        </div>
      </div>
    </div>
  )
}
