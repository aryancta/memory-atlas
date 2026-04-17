"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { SiteHeader } from "@/components/site-header"
import { ImportProgress } from "@/components/import-progress"
import { 
  ArrowRight, 
  ArrowLeft, 
  FileText, 
  Camera, 
  MessageCircle, 
  Bookmark, 
  Calendar,
  Share2,
  Check,
  Sparkles
} from "lucide-react"
import { APP_CONFIG, SOURCE_TYPES, DEMO_CONFIG } from "@/lib/constants"

const steps = DEMO_CONFIG.onboardingSteps

export default function OnboardingPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const [selectedSources, setSelectedSources] = useState<string[]>([])
  const [isImporting, setIsImporting] = useState(false)

  const toggleSource = (sourceId: string) => {
    setSelectedSources(prev => 
      prev.includes(sourceId) 
        ? prev.filter(id => id !== sourceId)
        : [...prev, sourceId]
    )
  }

  const handleNext = () => {
    if (currentStep === 1 && selectedSources.length === 0) return
    
    if (currentStep === steps.length - 1) {
      setIsImporting(true)
      return
    }
    
    setCurrentStep(prev => prev + 1)
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1)
    }
  }

  const handleImportComplete = () => {
    router.push('/dashboard')
  }

  const getSourceIcon = (iconName: string) => {
    const icons = {
      FileText, Camera, MessageCircle, Bookmark, Calendar, Share2
    }
    const Icon = icons[iconName as keyof typeof icons] || FileText
    return Icon
  }

  const progressPercentage = ((currentStep + 1) / steps.length) * 100

  if (isImporting) {
    return (
      <div className="min-h-screen bg-cosmic-gradient">
        <SiteHeader showCTA={false} />
        <div className="container py-20">
          <ImportProgress 
            selectedSources={selectedSources.map(id => 
              SOURCE_TYPES.find(s => s.id === id)?.label || id
            )}
            onComplete={handleImportComplete}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cosmic-gradient">
      <SiteHeader showCTA={false} />
      
      <div className="container py-12">
        {/* Progress Indicator */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-between mb-6">
            <div className="text-sm text-white/70">
              Step {currentStep + 1} of {steps.length}
            </div>
            <div className="text-sm text-white/70">
              {Math.round(progressPercentage)}% Complete
            </div>
          </div>
          <Progress value={progressPercentage} className="h-2" />
          
          <div className="flex justify-between mt-4">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                  index <= currentStep
                    ? 'bg-aurora-cyan text-cosmic-deep'
                    : 'bg-white/10 text-white/40'
                }`}
              >
                {index < currentStep ? (
                  <Check className="w-4 h-4" />
                ) : (
                  index + 1
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              {/* Step 0: Welcome */}
              {currentStep === 0 && (
                <div className="text-center space-y-8">
                  <div className="space-y-4">
                    <Badge variant="outline" className="border-aurora-cyan/50 text-aurora-cyan bg-aurora-cyan/10">
                      <Sparkles className="w-3 h-3 mr-1" />
                      Welcome to Memory Atlas
                    </Badge>
                    
                    <h1 className="text-4xl md:text-6xl font-bold text-white">
                      {steps[0].title}
                    </h1>
                    
                    <p className="text-xl text-white/70 max-w-2xl mx-auto">
                      {steps[0].description}
                    </p>
                  </div>
                  
                  <div className="relative max-w-2xl mx-auto">
                    <Image
                      src="/hero-constellation.svg"
                      alt="Memory constellation"
                      width={600}
                      height={300}
                      className="w-full h-auto"
                    />
                  </div>
                  
                  <div className="space-y-4">
                    <p className="text-white/60 max-w-lg mx-auto">
                      Transform your scattered notes, photos, messages, and ideas into a living constellation 
                      where every memory is connected and discoverable.
                    </p>
                  </div>
                </div>
              )}

              {/* Step 1: Source Selection */}
              {currentStep === 1 && (
                <div className="space-y-8">
                  <div className="text-center space-y-4">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">
                      {steps[1].title}
                    </h2>
                    <p className="text-xl text-white/70 max-w-2xl mx-auto">
                      {steps[1].description}
                    </p>
                  </div>
                  
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {SOURCE_TYPES.map((source) => {
                      const Icon = getSourceIcon(source.icon)
                      const isSelected = selectedSources.includes(source.id)
                      
                      return (
                        <motion.div
                          key={source.id}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Card
                            className={`cursor-pointer transition-all duration-200 ${
                              isSelected
                                ? 'bg-aurora-cyan/10 border-aurora-cyan/50 shadow-lg'
                                : 'glass hover:bg-white/10'
                            }`}
                            onClick={() => toggleSource(source.id)}
                          >
                            <CardContent className="p-6">
                              <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                  <div 
                                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                                    style={{ 
                                      backgroundColor: `${source.color}20`,
                                      color: source.color 
                                    }}
                                  >
                                    <Icon className="w-5 h-5" />
                                  </div>
                                  
                                  {isSelected && (
                                    <div className="w-6 h-6 rounded-full bg-aurora-cyan flex items-center justify-center">
                                      <Check className="w-4 h-4 text-cosmic-deep" />
                                    </div>
                                  )}
                                </div>
                                
                                <div>
                                  <h3 className="font-semibold text-white mb-1">
                                    {source.label}
                                  </h3>
                                  <p className="text-sm text-white/60">
                                    {source.description}
                                  </p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      )
                    })}
                  </div>
                  
                  {selectedSources.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center"
                    >
                      <p className="text-aurora-cyan">
                        ✨ {selectedSources.length} source{selectedSources.length !== 1 ? 's' : ''} selected
                      </p>
                    </motion.div>
                  )}
                </div>
              )}

              {/* Step 2: Import Preview */}
              {currentStep === 2 && (
                <div className="text-center space-y-8">
                  <div className="space-y-4">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">
                      {steps[2].title}
                    </h2>
                    <p className="text-xl text-white/70 max-w-2xl mx-auto">
                      {steps[2].description}
                    </p>
                  </div>
                  
                  <Card className="glass max-w-2xl mx-auto">
                    <CardContent className="p-8">
                      <div className="space-y-6">
                        <div className="flex items-center justify-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-aurora-violet/20 to-aurora-magenta/20 flex items-center justify-center">
                            <Sparkles className="w-6 h-6 text-aurora-violet" />
                          </div>
                          <div className="text-left">
                            <h3 className="font-semibold text-white">Ready to Import</h3>
                            <p className="text-sm text-white/70">
                              {selectedSources.length} source{selectedSources.length !== 1 ? 's' : ''} connected
                            </p>
                          </div>
                        </div>
                        
                        <div className="space-y-3">
                          <h4 className="text-sm font-medium text-white/70">Your Sources</h4>
                          <div className="flex flex-wrap gap-2 justify-center">
                            {selectedSources.map((sourceId) => {
                              const source = SOURCE_TYPES.find(s => s.id === sourceId)
                              if (!source) return null
                              
                              return (
                                <Badge 
                                  key={sourceId}
                                  variant="outline"
                                  className="border-aurora-cyan/50 text-aurora-cyan bg-aurora-cyan/10"
                                >
                                  {source.label}
                                </Badge>
                              )
                            })}
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div>
                            <div className="text-2xl font-bold text-white">2.8K+</div>
                            <div className="text-sm text-white/60">Memories to organize</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-white">127</div>
                            <div className="text-sm text-white/60">Connections to find</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-white">~30s</div>
                            <div className="text-sm text-white/60">Setup time</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="max-w-2xl mx-auto mt-12">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={handleBack}
              disabled={currentStep === 0}
              className="text-white/70 hover:text-white hover:bg-white/10"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            
            <div className="flex items-center gap-4">
              <Button
                asChild
                variant="ghost"
                className="text-white/70 hover:text-white hover:bg-white/10"
              >
                <Link href="/dashboard">
                  Skip Setup
                </Link>
              </Button>
              
              <Button
                onClick={handleNext}
                disabled={currentStep === 1 && selectedSources.length === 0}
                className="bg-aurora-gradient text-white font-medium hover:opacity-90 transition-opacity"
              >
                {currentStep === steps.length - 1 ? 'Start Import' : 'Continue'}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}