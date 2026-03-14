"use client"

import { useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"
import { useUser } from "@/lib/user-context"

const LOGIN_PATH = "/login"

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const { isAuthenticated, authReady } = useUser()

  useEffect(() => {
    if (!authReady) return

    if (!isAuthenticated && pathname !== LOGIN_PATH) {
      const nextPath = pathname || "/"
      router.replace(`${LOGIN_PATH}?next=${encodeURIComponent(nextPath)}`)
    }
  }, [authReady, isAuthenticated, pathname, router])

  if (!authReady) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-6">
        <p className="text-sm text-muted-foreground">Preparing your secure session...</p>
      </div>
    )
  }

  if (!isAuthenticated && pathname !== LOGIN_PATH) {
    return null
  }

  return <>{children}</>
}
