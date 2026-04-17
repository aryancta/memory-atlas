import Link from "next/link"
import { APP_CONFIG } from "@/lib/constants"

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-cosmic-deep/30 backdrop-blur-sm">
      <div className="container py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">
              {APP_CONFIG.name}
            </h3>
            <p className="text-sm text-white/70 max-w-xs">
              {APP_CONFIG.tagline}
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-white">Product</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/onboarding" className="text-white/70 hover:text-white transition-colors">
                  Demo
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="text-white/70 hover:text-white transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/collections" className="text-white/70 hover:text-white transition-colors">
                  Collections
                </Link>
              </li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-white">Project</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-white/70">
                Built for hackathon submission
              </li>
              <li className="text-white/70">
                By {APP_CONFIG.author}
              </li>
              <li className="text-white/70">
                Version {APP_CONFIG.version}
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
          <p className="text-sm text-white/50">
            © 2024 {APP_CONFIG.author}. Built for hackathon demonstration.
          </p>
          <p className="text-sm text-white/50">
            Made with ❤️ using Next.js, Prisma, and Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}