"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { APP_CONFIG } from "@/lib/constants"

interface SiteHeaderProps {
  showCTA?: boolean
}

export function SiteHeader({ showCTA = true }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-cosmic-deep/50 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
          <Image
            src="/logo.svg"
            alt={APP_CONFIG.name}
            width={32}
            height={32}
            className="h-8 w-8"
          />
          <span className="text-xl font-bold text-aurora bg-aurora-gradient bg-clip-text text-transparent">
            {APP_CONFIG.name}
          </span>
        </Link>
        
        {showCTA && (
          <div className="flex items-center space-x-4">
            <Button
              asChild
              variant="ghost"
              className="text-white/70 hover:text-white hover:bg-white/10"
            >
              <Link href="/onboarding">
                Try Demo
              </Link>
            </Button>
            <Button
              asChild
              className="bg-aurora-gradient text-white font-medium hover:opacity-90 transition-opacity"
            >
              <Link href="/onboarding">
                Get Started
              </Link>
            </Button>
          </div>
        )}
      </div>
    </header>
  )
}