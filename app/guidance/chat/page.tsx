"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { Navigation } from "@/components/guidely/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Send, Bot, User, Map, GraduationCap, Calendar, BookOpen,
  MessageSquarePlus, Download, ChevronRight,
} from "lucide-react"

interface Message {
  id: string
  role: "user" | "bot"
  text: string
  actions?: { label: string; href: string }[]
}

const quickQuestions = [
  "Which stream is best for me?",
  "What can I do after 10th?",
  "What exams should I prepare for?",
  "Best colleges near my city?",
  "Best career options based on my interest?",
  "How much time needed for JEE?",
  "Can I crack NEET with 2 years prep?",
]

const botResponses: Record<string, { text: string; actions?: { label: string; href: string }[] }> = {
  default: {
    text: "That is a great question! Based on your profile, I recommend exploring the Career Paths section to find a roadmap tailored to your interests. You can also book a session with one of our live mentors for personalized advice.",
    actions: [
      { label: "View Roadmap", href: "/career-paths" },
      { label: "Book Mentor", href: "/mentors" },
    ],
  },
  stream: {
    text: "Choosing the right stream depends on your interests and strengths. If you enjoy Mathematics and Physics, PCM (Science) is ideal for engineering. If you love Biology, PCB opens doors to medical careers. Commerce is great for business-minded students, and Arts suits creative and analytical thinkers. Would you like to take our detailed assessment?",
    actions: [
      { label: "Take Assessment", href: "/guidance/assessment" },
      { label: "Explore Streams", href: "/streams" },
    ],
  },
  after10: {
    text: "After 10th, you have several options: choose Science (PCM/PCB), Commerce, or Arts streams in 11th-12th. You can also explore Diploma/Polytechnic courses for early career entry, or ITI for vocational skills. Your choice depends on your career goals.",
    actions: [
      { label: "View Career Paths", href: "/career-paths" },
      { label: "Explore Streams", href: "/streams" },
    ],
  },
  exams: {
    text: "Key exams after 12th include JEE Main & Advanced (Engineering), NEET (Medical), CUET (Central Universities), CLAT (Law), CA Foundation (Commerce), and NDA (Defence). The right exam depends on your chosen stream and career goal.",
    actions: [
      { label: "Explore Exams", href: "/exams" },
      { label: "Add Deadline", href: "/deadlines" },
    ],
  },
  colleges: {
    text: "Finding the right college depends on your stream, budget, and location preferences. I recommend exploring our institutes page where you can filter by city, fees, and ratings. Top colleges include IITs, NITs, AIIMS, DU colleges, and many more.",
    actions: [
      { label: "Find Colleges", href: "/institutes" },
      { label: "View Rankings", href: "/institutes/colleges" },
    ],
  },
  career: {
    text: "Based on popular career paths: Engineering offers 6-30 LPA starting, Medical gives 8-25 LPA, CA starts at 7-20 LPA, and Government jobs offer stability at 5-15 LPA. Tech careers in AI/ML and software development are currently the highest in demand.",
    actions: [
      { label: "View Career Paths", href: "/career-paths" },
      { label: "View Courses", href: "/courses" },
    ],
  },
  jee: {
    text: "For JEE, most students need 1-2 years of dedicated preparation. Start with NCERT basics, then move to advanced problem solving. Key subjects: Physics, Chemistry, and Mathematics. Daily 5-6 hours of focused study with regular mock tests is recommended.",
    actions: [
      { label: "JEE Course", href: "/courses" },
      { label: "Find JEE Mentor", href: "/mentors" },
    ],
  },
  neet: {
    text: "Yes, 2 years is sufficient for NEET preparation if you are consistent! Focus on NCERT thoroughly, practice MCQs daily, and take weekly mock tests. Biology carries the most weight (360/720 marks). Start with Biology basics and build Chemistry alongside.",
    actions: [
      { label: "NEET Resources", href: "/resources" },
      { label: "Find Mentor", href: "/mentors" },
    ],
  },
}

function getResponse(msg: string) {
  const lower = msg.toLowerCase()
  if (lower.includes("stream") || lower.includes("best for me")) return botResponses.stream
  if (lower.includes("after 10") || lower.includes("10th")) return botResponses.after10
  if (lower.includes("exam")) return botResponses.exams
  if (lower.includes("college") || lower.includes("city")) return botResponses.colleges
  if (lower.includes("career") || lower.includes("interest")) return botResponses.career
  if (lower.includes("jee") || lower.includes("time")) return botResponses.jee
  if (lower.includes("neet") || lower.includes("crack")) return botResponses.neet
  return botResponses.default
}

export default function GuidanceChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "bot",
      text: "Hello! I am your AI Career Counselor. I can help you with stream selection, exam guidance, college recommendations, study plans, and much more. What would you like to know?",
    },
  ])
  const [input, setInput] = useState("")
  const [chatHistory] = useState(["Session 1 - Stream Selection", "Session 2 - JEE Guidance", "Session 3 - College Search"])
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const sendMessage = (text: string) => {
    if (!text.trim()) return
    const userMsg: Message = { id: Date.now().toString(), role: "user", text }
    const response = getResponse(text)
    const botMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: "bot",
      text: response.text,
      actions: response.actions,
    }
    setMessages((prev) => [...prev, userMsg, botMsg])
    setInput("")
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside className="hidden lg:flex w-72 flex-col border-r border-border bg-card p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif font-bold text-foreground">Chat History</h2>
            <Button variant="ghost" size="icon" className="text-muted-foreground bg-transparent">
              <MessageSquarePlus className="w-5 h-5" />
            </Button>
          </div>
          <div className="flex flex-col gap-1">
            {chatHistory.map((session, i) => (
              <button
                key={i}
                type="button"
                className={`text-left text-sm p-3 rounded-xl transition-colors ${
                  i === 0 ? "bg-primary/10 text-foreground font-medium" : "text-muted-foreground hover:bg-secondary"
                }`}
              >
                {session}
              </button>
            ))}
          </div>
          <div className="mt-auto pt-4 border-t border-border">
            <Button variant="ghost" className="w-full justify-start text-muted-foreground text-sm bg-transparent">
              <Download className="w-4 h-4 mr-2" />Export Chat to PDF
            </Button>
          </div>
        </aside>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Messages */}
          <ScrollArea className="flex-1 p-4 lg:p-6" ref={scrollRef}>
            <div className="max-w-3xl mx-auto flex flex-col gap-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  {msg.role === "bot" && (
                    <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center shrink-0 mt-1">
                      <Bot className="w-4 h-4 text-primary" />
                    </div>
                  )}
                  <div className={`max-w-[80%] ${msg.role === "user" ? "soft-card rounded-2xl rounded-tr-md p-4" : "soft-card rounded-2xl rounded-tl-md p-4"}`}>
                    <p className="text-sm text-foreground leading-relaxed">{msg.text}</p>
                    {msg.actions && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {msg.actions.map((action) => (
                          <Link key={action.label} href={action.href}>
                            <Button variant="outline" size="sm" className="rounded-full text-xs border-primary/30 text-foreground hover:bg-primary/10 bg-transparent">
                              {action.label}
                              <ChevronRight className="w-3 h-3 ml-1" />
                            </Button>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                  {msg.role === "user" && (
                    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center shrink-0 mt-1">
                      <User className="w-4 h-4 text-muted-foreground" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>

          {/* Quick Questions */}
          <div className="px-4 lg:px-6">
            <div className="max-w-3xl mx-auto">
              <ScrollArea className="w-full" style={{ overflowX: "auto" }}>
                <div className="flex gap-2 pb-3">
                  {quickQuestions.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => sendMessage(q)}
                      className="whitespace-nowrap text-xs px-3 py-1.5 rounded-full border border-border text-muted-foreground hover:border-primary/40 hover:text-foreground transition-colors bg-card"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </ScrollArea>
            </div>
          </div>

          {/* Input */}
          <div className="p-4 lg:p-6 border-t border-border">
            <div className="max-w-3xl mx-auto">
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
                  placeholder="Ask about your career, exams, colleges..."
                  className="flex-1 bg-card border-border rounded-full px-5 py-3"
                />
                <Button type="submit" size="icon" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full w-10 h-10 shrink-0">
                  <Send className="w-4 h-4" />
                  <span className="sr-only">Send</span>
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
