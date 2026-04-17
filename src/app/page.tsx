"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { HeroConstellation } from "@/components/hero-constellation"
import { APP_CONFIG } from "@/lib/constants"
import { 
  Zap, 
  Search, 
  Heart, 
  Sparkles, 
  Users, 
  Clock,
  ArrowRight,
  Star,
  Brain,
  Layers
} from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-cosmic-gradient">
      <SiteHeader />
      
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <Badge variant="outline" className="border-aurora-cyan/50 text-aurora-cyan bg-aurora-cyan/10">
                  <Sparkles className="w-3 h-3 mr-1" />
                  AI-Powered Memory Discovery
                </Badge>
                
                <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                  Rediscover Your{" "}
                  <span className="bg-aurora-gradient bg-clip-text text-transparent">
                    Digital Universe
                  </span>
                </h1>
                
                <p className="text-xl text-white/70 max-w-lg">
                  {APP_CONFIG.tagline}
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  asChild
                  size="lg"
                  className="bg-aurora-gradient text-white font-medium hover:opacity-90 transition-opacity"
                >
                  <Link href="/onboarding">
                    Start Exploring
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                
                <Button
                  asChild
                  variant="outline"
                  size="lg" 
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  <Link href="/dashboard">
                    View Demo
                  </Link>
                </Button>
              </div>
              
              {/* Stats */}
              <div className="flex items-center gap-8 pt-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">2.8K+</div>
                  <div className="text-sm text-white/60">Memories Organized</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">127</div>
                  <div className="text-sm text-white/60">Connections Found</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">42</div>
                  <div className="text-sm text-white/60">Collections Created</div>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="relative"
            >
              <HeroConstellation />
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="py-20 bg-cosmic-midnight/50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center space-y-4 mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              Three Steps to{" "}
              <span className="text-aurora bg-aurora-gradient bg-clip-text text-transparent">
                Rediscovery
              </span>
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Transform scattered digital fragments into meaningful connections
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Search,
                title: "Search by Feeling",
                description: "Find memories using emotions, people, and context instead of exact keywords",
                color: "text-aurora-cyan"
              },
              {
                icon: Sparkles,
                title: "Discover Connections", 
                description: "See your memories as a living constellation of related moments and ideas",
                color: "text-aurora-violet"
              },
              {
                icon: Heart,
                title: "Curate Your Story",
                description: "Organize discoveries into meaningful collections and shareable narratives",
                color: "text-aurora-magenta"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="glass h-full p-6 hover:bg-white/10 transition-colors">
                  <CardContent className="p-0 space-y-4">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br from-aurora-violet/20 to-aurora-magenta/20 flex items-center justify-center`}>
                      <feature.icon className={`w-6 h-6 ${feature.color}`} />
                    </div>
                    <h3 className="text-xl font-semibold text-white">
                      {feature.title}
                    </h3>
                    <p className="text-white/70">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Before/After Section */}
      <section className="py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center space-y-4 mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              From Lost to Found
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              See how Memory Atlas transforms chaos into clarity
            </p>
          </motion.div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Before */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="glass p-6 h-full">
                <CardContent className="p-0 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-red-500/20 flex items-center justify-center">
                      <Search className="w-4 h-4 text-red-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white">Before: Lost in Clutter</h3>
                  </div>
                  
                  <ul className="space-y-3 text-white/70">
                    <li className="flex items-start gap-3">
                      <div className="w-1 h-1 rounded-full bg-red-400 mt-2" />
                      <span>Searching through endless folders and apps</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1 h-1 rounded-full bg-red-400 mt-2" />
                      <span>Forgetting where you saved important thoughts</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1 h-1 rounded-full bg-red-400 mt-2" />
                      <span>Missing connections between related ideas</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1 h-1 rounded-full bg-red-400 mt-2" />
                      <span>Valuable memories buried and forgotten</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
            
            {/* After */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="glass p-6 h-full border-aurora-cyan/30">
                <CardContent className="p-0 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-aurora-cyan/20 flex items-center justify-center">
                      <Star className="w-4 h-4 text-aurora-cyan" />
                    </div>
                    <h3 className="text-xl font-semibold text-white">After: Found in Context</h3>
                  </div>
                  
                  <ul className="space-y-3 text-white/70">
                    <li className="flex items-start gap-3">
                      <div className="w-1 h-1 rounded-full bg-aurora-cyan mt-2" />
                      <span>Search by emotion, people, and context</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1 h-1 rounded-full bg-aurora-cyan mt-2" />
                      <span>Discover forgotten memories when you need them</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1 h-1 rounded-full bg-aurora-cyan mt-2" />
                      <span>See beautiful connections between moments</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1 h-1 rounded-full bg-aurora-cyan mt-2" />
                      <span>Curate meaningful stories from your past</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Social Proof Section */}
      <section className="py-20 bg-cosmic-midnight/50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center space-y-8"
          >
            <div className="space-y-4">
              <Badge variant="outline" className="border-aurora-violet/50 text-aurora-violet bg-aurora-violet/10">
                <Brain className="w-3 h-3 mr-1" />
                Hackathon Innovation
              </Badge>
              <h2 className="text-3xl md:text-5xl font-bold text-white">
                Built for the Future of{" "}
                <span className="text-aurora bg-aurora-gradient bg-clip-text text-transparent">
                  Personal AI
                </span>
              </h2>
              <p className="text-xl text-white/70 max-w-2xl mx-auto">
                Memory Atlas demonstrates how AI can help us rediscover and reconnect with our digital lives in meaningful ways
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              {[
                {
                  icon: Layers,
                  title: "Modern Architecture",
                  description: "Built with Next.js 14, TypeScript, and Prisma for performance and scalability"
                },
                {
                  icon: Zap,
                  title: "Intelligent Search",
                  description: "Mock AI-powered semantic search that feels magical but remains understandable"
                },
                {
                  icon: Users,
                  title: "User-Centered Design",
                  description: "Prioritizes emotional connection and intuitive interaction over technical complexity"
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center space-y-3"
                >
                  <div className="w-12 h-12 mx-auto rounded-lg bg-gradient-to-br from-aurora-violet/20 to-aurora-magenta/20 flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-aurora-violet" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="text-white/70 text-sm">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-3xl md:text-5xl font-bold text-white">
                Ready to Rediscover Your{" "}
                <span className="text-aurora bg-aurora-gradient bg-clip-text text-transparent">
                  Digital Memories?
                </span>
              </h2>
              <p className="text-xl text-white/70 max-w-2xl mx-auto">
                Start exploring your personal constellation of memories, ideas, and connections
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-aurora-gradient text-white font-medium hover:opacity-90 transition-opacity"
              >
                <Link href="/onboarding">
                  Begin Your Journey
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white/20 text-white hover:bg-white/10"
              >
                <Link href="/dashboard">
                  Explore Demo
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
      
      <SiteFooter />
    </div>
  )
}