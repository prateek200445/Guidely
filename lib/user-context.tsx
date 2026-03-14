"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"

export type EducationLevel =
  | "class-8"
  | "class-9"
  | "class-10"
  | "class-11"
  | "class-12"
  | "college"
  | "graduate"

export type StreamType = "pcm" | "pcb" | "commerce" | "arts" | "diploma" | "sports"

export interface UserProfile {
  name: string
  educationLevel: EducationLevel
  city: string
  state: string
  language: "hindi" | "english"
  interests: string[]
  strengths: string[]
  weaknesses: string[]
  dreamGoals: string[]
  stream?: StreamType
  examTarget?: string
  onboarded: boolean
}

const defaultProfile: UserProfile = {
  name: "",
  educationLevel: "class-10",
  city: "",
  state: "",
  language: "english",
  interests: [],
  strengths: [],
  weaknesses: [],
  dreamGoals: [],
  onboarded: false,
}

interface UserContextValue {
  profile: UserProfile
  isAuthenticated: boolean
  authReady: boolean
  updateProfile: (updates: Partial<UserProfile>) => void
  completeOnboarding: () => void
  login: () => void
  logout: () => void
}

const UserContext = createContext<UserContextValue | undefined>(undefined)

export function UserProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<UserProfile>(defaultProfile)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [authReady, setAuthReady] = useState(false)

  useEffect(() => {
    try {
      const storedAuth = window.localStorage.getItem("guidely-authenticated")
      setIsAuthenticated(storedAuth === "true")
    } catch {
      setIsAuthenticated(false)
    } finally {
      setAuthReady(true)
    }
  }, [])

  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...updates }))
  }

  const completeOnboarding = () => {
    setProfile((prev) => ({ ...prev, onboarded: true }))
  }

  const login = () => {
    setIsAuthenticated(true)
    try {
      window.localStorage.setItem("guidely-authenticated", "true")
    } catch {
      // Ignore storage failures and keep in-memory auth.
    }
  }

  const logout = () => {
    setIsAuthenticated(false)
    try {
      window.localStorage.setItem("guidely-authenticated", "false")
    } catch {
      // Ignore storage failures and keep in-memory auth.
    }
  }

  return (
    <UserContext.Provider
      value={{ profile, isAuthenticated, authReady, updateProfile, completeOnboarding, login, logout }}
    >
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (!context) throw new Error("useUser must be used within UserProvider")
  return context
}
