"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { Navigation } from "@/components/guidely/navigation"
import { mentors } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send, Phone, MoreVertical } from "lucide-react"
import Link from "next/link"

interface Message {
  id: string
  sender: "user" | "mentor"
  text: string
  timestamp: Date
}

export default function MentorChatPage() {
  const params = useParams()
  const mentorId = params.id as string
  const mentor = mentors.find((m) => m.id === mentorId)

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "mentor",
      text: "Hi! Thanks for reaching out. How can I help you today?",
      timestamp: new Date(Date.now() - 5 * 60000),
    },
    {
      id: "2",
      sender: "user",
      text: "I'm confused about which stream to choose after class 10. Can you guide me?",
      timestamp: new Date(Date.now() - 4 * 60000),
    },
    {
      id: "3",
      sender: "mentor",
      text: "Of course! That's a crucial decision. Let me ask you a few questions to understand your interests better. What subjects do you enjoy the most?",
      timestamp: new Date(Date.now() - 3 * 60000),
    },
  ])

  const [inputValue, setInputValue] = useState("")

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    const newMessage: Message = {
      id: String(messages.length + 1),
      sender: "user",
      text: inputValue,
      timestamp: new Date(),
    }

    setMessages([...messages, newMessage])
    setInputValue("")

    // Simulate mentor response
    setTimeout(() => {
      const responses = [
        "That's great! Tell me more about your interests.",
        "I understand. Let's explore some options for you.",
        "That sounds interesting. Have you considered the career prospects?",
        "Good point. Let me share some resources with you.",
      ]
      const randomResponse = responses[Math.floor(Math.random() * responses.length)]

      const mentorMessage: Message = {
        id: String(messages.length + 2),
        sender: "mentor",
        text: randomResponse,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, mentorMessage])
    }, 1000)
  }

  if (!mentor) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="container mx-auto px-6 lg:px-10 py-10">
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">Mentor not found</p>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />

      <main className="flex-1 flex flex-col container mx-auto px-6 lg:px-10 py-10 max-w-3xl">
        {/* Chat Header */}
        <div className="soft-card rounded-2xl p-4 flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div>
              <h1 className="font-serif font-bold text-foreground">{mentor.name}</h1>
              <p className="text-sm text-muted-foreground">{mentor.specialization}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge 
              className={`text-xs ${mentor.available ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}`}
              variant="outline"
            >
              {mentor.available ? "Online" : "Offline"}
            </Badge>
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
              <Phone className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
              <MoreVertical className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Messages Container */}
        <div className="flex-1 mb-6 flex flex-col gap-4 overflow-y-auto max-h-[calc(100vh-300px)]">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2.5 rounded-2xl ${
                  message.sender === "user"
                    ? "bg-primary text-primary-foreground rounded-br-none"
                    : "bg-card border border-border text-foreground rounded-bl-none"
                }`}
              >
                <p className="text-sm">{message.text}</p>
                <p className={`text-xs mt-1 ${
                  message.sender === "user" 
                    ? "text-primary-foreground/70" 
                    : "text-muted-foreground"
                }`}>
                  {message.timestamp.toLocaleTimeString("en-IN", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Info Banner */}
        <div className="bg-blue-100 border border-blue-300 rounded-xl p-4 mb-6 text-xs text-blue-800">
          <p className="font-medium mb-1">💡 Pro Tip</p>
          <p>For detailed guidance on your career path, consider booking a video session with {mentor.name}.</p>
        </div>

        {/* Input Area */}
        <form onSubmit={handleSendMessage} className="flex gap-3">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type your question here..."
            className="flex-1 bg-card border-border rounded-full"
          />
          <Button
            type="submit"
            disabled={!inputValue.trim()}
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6"
          >
            <Send className="w-4 h-4" />
          </Button>
        </form>

        {/* Action Link */}
        <div className="text-center mt-6">
          <Link href={`/mentors/${mentor.id}`}>
            <Button variant="ghost" className="text-primary text-sm">
              ← Back to Profile
            </Button>
          </Link>
        </div>
      </main>
    </div>
  )
}
