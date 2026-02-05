"use client"

import Link from "next/link"
import { Brain, BookOpen, User, BarChart3, CheckSquare, Map, FolderOpen } from "lucide-react"

function RecentGuidanceCard() {
  return (
    <Link href="/guidance/chat" className="block">
      <div className="soft-card rounded-2xl p-6 lg:row-span-2 flex flex-col transition-all h-full cursor-pointer">
        <h3 className="text-xl lg:text-2xl font-serif font-bold text-foreground mb-1">Recent Guidance</h3>
        <p className="text-sm text-muted-foreground italic mb-6">AI powered help for your unique (24/7)</p>
        <div className="flex-1 flex items-center justify-center">
          <svg viewBox="0 0 220 160" className="w-56 h-40" fill="none" stroke="hsl(20 10% 30%)" strokeWidth="1.2">
            <circle cx="70" cy="60" r="22" stroke="hsl(350 50% 75%)" strokeWidth="1.5" />
            <path d="M58 55 c4-10 20-10 24 0" stroke="hsl(350 50% 75%)" strokeWidth="1.5" />
            <path d="M58 65 c4 10 20 10 24 0" stroke="hsl(350 50% 75%)" strokeWidth="1.5" />
            <line x1="70" y1="38" x2="70" y2="30" stroke="hsl(350 50% 75%)" />
            <circle cx="30" cy="100" r="5" />
            <circle cx="60" cy="120" r="5" />
            <circle cx="30" cy="140" r="5" />
            <circle cx="70" cy="90" r="3" fill="hsl(20 10% 30%)" stroke="none" />
            <line x1="70" y1="82" x2="70" y2="90" />
            <line x1="67" y1="90" x2="35" y2="98" strokeDasharray="3 2" />
            <line x1="35" y1="100" x2="55" y2="118" strokeDasharray="3 2" />
            <line x1="55" y1="122" x2="35" y2="138" strokeDasharray="3 2" />
            <rect x="150" y="50" width="30" height="24" rx="2" stroke="hsl(350 50% 75%)" strokeWidth="1.5" />
            <line x1="165" y1="50" x2="165" y2="74" stroke="hsl(350 50% 75%)" strokeWidth="1.5" />
            <circle cx="165" cy="62" r="20" stroke="hsl(350 50% 75%)" strokeWidth="0.5" opacity="0.3" />
            <line x1="92" y1="60" x2="148" y2="60" strokeDasharray="4 3" />
          </svg>
        </div>
        <p className="text-sm font-medium text-foreground text-center mt-2">AI Chatbot Counsellor</p>
      </div>
    </Link>
  )
}

function ProgressCard() {
  return (
    <Link href="/dashboard/progress" className="block">
      <div className="soft-card rounded-2xl p-5 transition-all cursor-pointer h-full">
        <h3 className="text-base font-bold text-foreground mb-4">Your Progress</h3>
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="flex-1 h-3 rounded-full bg-secondary overflow-hidden">
              <div className="h-full rounded-full bg-primary transition-all duration-1000" style={{ width: "75%" }} />
            </div>
            <span className="text-sm font-semibold text-foreground w-10 text-right">75%</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-1 h-3 rounded-full bg-secondary overflow-hidden">
              <div className="h-full rounded-full bg-primary transition-all duration-1000" style={{ width: "40%" }} />
            </div>
            <span className="text-sm font-semibold text-foreground w-10 text-right">40%</span>
          </div>
        </div>
      </div>
    </Link>
  )
}

function DeadlinesCard() {
  return (
    <Link href="/deadlines" className="block">
      <div className="soft-card rounded-2xl p-5 transition-all cursor-pointer h-full">
        <h3 className="text-base font-bold text-foreground mb-4">Upcoming Deadlines</h3>
        <div className="flex flex-col gap-2">
          <p className="text-sm text-foreground">MBA Application - Oct 15</p>
          <p className="text-sm text-foreground">Python Cert. Nov 1</p>
        </div>
      </div>
    </Link>
  )
}

function MentorsCard() {
  return (
    <Link href="/mentors" className="block">
      <div className="soft-card rounded-2xl p-5 transition-all cursor-pointer h-full">
        <h3 className="text-base font-bold text-foreground mb-4">Live Mentors</h3>
        <div className="flex items-center gap-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="w-12 h-12 rounded-full border-2 border-primary flex items-center justify-center">
              <User className="w-6 h-6 text-primary" />
            </div>
          ))}
        </div>
      </div>
    </Link>
  )
}

function ResourcesCard() {
  return (
    <Link href="/resources" className="block">
      <div className="soft-card rounded-2xl p-5 transition-all cursor-pointer h-full">
        <h3 className="text-base font-bold text-foreground mb-4">{"Knowledge & Resources"}</h3>
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: Brain, label: "Notes" },
            { icon: BookOpen, label: "Books" },
            { icon: BarChart3, label: "Analytics" },
            { icon: CheckSquare, label: "Tasks" },
            { icon: Map, label: "Roadmap" },
            { icon: FolderOpen, label: "Files" },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/15 border border-primary/20 hover:bg-primary/25 transition-colors"
            >
              <item.icon className="w-5 h-5 text-primary" />
            </div>
          ))}
        </div>
      </div>
    </Link>
  )
}

export function DashboardPanel() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
      <RecentGuidanceCard />
      <ProgressCard />
      <DeadlinesCard />
      <MentorsCard />
      <ResourcesCard />
    </div>
  )
}
