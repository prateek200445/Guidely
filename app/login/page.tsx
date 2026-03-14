"use client"

import Link from "next/link"
import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react"
import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Navigation } from "@/components/guidely/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useUser } from "@/lib/user-context"

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { login, isAuthenticated, authReady } = useUser()
  const [showPassword, setShowPassword] = useState(false)

  const nextPath = searchParams.get("next")
  const redirectPath = nextPath && nextPath.startsWith("/") ? nextPath : "/"

  useEffect(() => {
    if (authReady && isAuthenticated) {
      router.replace(redirectPath)
    }
  }, [authReady, isAuthenticated, redirectPath, router])

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    login()
    router.replace(redirectPath)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-6 lg:px-10 py-10 lg:py-14">
        <div className="max-w-md mx-auto soft-card rounded-3xl p-6 lg:p-8 border border-border">
          <div className="text-center mb-6">
            <div className="w-14 h-14 rounded-2xl bg-primary/20 border border-primary/30 mx-auto flex items-center justify-center mb-3">
              <LockKeyhole className="w-7 h-7 text-foreground" />
            </div>
            <h1 className="text-3xl font-serif font-bold text-foreground">Welcome Back</h1>
            <p className="text-sm text-muted-foreground mt-1">Sign in to access your personalized guidance dashboard.</p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                <Input id="email" type="email" placeholder="you@example.com" className="pl-10" required />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="pr-10"
                  required
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  onClick={() => setShowPassword((value) => !value)}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-muted-foreground">
                <input type="checkbox" className="rounded border-border" />
                Remember me
              </label>
              <Link href="/guidance/chat" className="text-foreground underline underline-offset-4">
                Forgot password?
              </Link>
            </div>

            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
              Sign In
            </Button>
          </form>

          <p className="text-sm text-muted-foreground text-center mt-5">
            New to Guidely?{" "}
            <Link href="/onboarding" className="text-foreground underline underline-offset-4">
              Create your profile
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}
