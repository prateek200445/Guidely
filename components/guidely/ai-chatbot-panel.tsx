"use client"

import { useState } from "react"
import { MessageCircle, Calendar, Target, MoreHorizontal, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function AIChatbotPanel() {
  const [message, setMessage] = useState("")

  return (
    <div className="h-full flex flex-col">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-4 lg:mb-6">
        <h2 className="text-lg lg:text-xl font-semibold text-white">AI Chatbot Counselor</h2>
        <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white hover:bg-white/10">
          <MoreHorizontal className="w-5 h-5" />
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="space-y-3 mb-6 lg:mb-8">
        <div className="glass-card rounded-xl lg:rounded-2xl p-3 lg:p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
            <Target className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <p className="text-sm font-semibold text-amber-400">Goals Achieved</p>
            <p className="text-xs text-slate-400">Active: 5 | Recommendations: 15+</p>
          </div>
        </div>

        <div className="glass-card rounded-xl lg:rounded-2xl p-3 lg:p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
            <Calendar className="w-5 h-5 text-cyan-400" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-white">Counseling sessions in the last 6 months</p>
            <p className="text-xs text-slate-400">Sessions: 12</p>
          </div>
          <span className="text-xs text-cyan-400 font-semibold">28.03 Hrs</span>
        </div>
      </div>

      {/* AI Orb */}
      <div className="flex-1 flex items-center justify-center py-6 lg:py-8">
        <div className="relative">
          {/* Outer Glow Ring */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500/20 to-teal-500/20 blur-2xl scale-150" />
          
          {/* Middle Ring */}
          <div className="absolute inset-4 lg:inset-6 rounded-full border border-cyan-500/30 animate-pulse" />
          
          {/* Inner Orb */}
          <div className="relative w-36 h-36 sm:w-44 sm:h-44 lg:w-52 lg:h-52 rounded-full bg-gradient-to-br from-cyan-500/30 via-teal-500/20 to-slate-900 animate-pulse-glow flex items-center justify-center">
            {/* Glowing Core */}
            <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-full bg-gradient-to-br from-cyan-400/40 to-teal-500/30 flex items-center justify-center animate-float">
              {/* Robot Face */}
              <div className="relative">
                <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full bg-cyan-500/30 flex items-center justify-center">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 lg:w-3 lg:h-3 rounded-full bg-cyan-300" />
                    <div className="w-2 h-2 lg:w-3 lg:h-3 rounded-full bg-cyan-300" />
                  </div>
                </div>
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 lg:w-5 h-1 lg:h-1.5 rounded-full bg-cyan-400/50" />
              </div>
            </div>
          </div>
          
          {/* Aura Label */}
          <div className="absolute -bottom-2 lg:-bottom-4 left-1/2 -translate-x-1/2">
            <span className="text-lg lg:text-xl font-bold bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
              Aura
            </span>
          </div>

          {/* Floating Particles */}
          <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-cyan-400/60 animate-ping" />
          <div className="absolute bottom-8 left-2 w-1.5 h-1.5 rounded-full bg-teal-400/60 animate-ping" style={{ animationDelay: '0.5s' }} />
          <div className="absolute top-12 left-6 w-1 h-1 rounded-full bg-cyan-300/60 animate-ping" style={{ animationDelay: '1s' }} />
        </div>
      </div>

      {/* Chat Input */}
      <div className="mt-auto">
        <div className="glass-card rounded-xl lg:rounded-2xl p-3 lg:p-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
              <MessageCircle className="w-4 h-4 lg:w-5 lg:h-5 text-cyan-400" />
            </div>
            <Input 
              type="text"
              placeholder="Ask Aura about your career..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="flex-1 bg-transparent border-none text-white placeholder:text-slate-500 focus-visible:ring-0 focus-visible:ring-offset-0 text-sm lg:text-base"
            />
            <Button 
              size="icon"
              className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white rounded-full w-8 h-8 lg:w-10 lg:h-10 flex-shrink-0"
            >
              <Send className="w-4 h-4" />
              <span className="sr-only">Send message</span>
            </Button>
          </div>
        </div>
        <p className="text-center text-xs text-slate-500 mt-3">AI Chatbot Counselor</p>
      </div>
    </div>
  )
}
