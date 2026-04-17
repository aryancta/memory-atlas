"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle, Loader2, Sparkles } from "lucide-react"
import { DEMO_CONFIG } from "@/lib/constants"

interface ImportProgressProps {
  selectedSources: string[]
  onComplete: () => void
}

export function ImportProgress({ selectedSources, onComplete }: ImportProgressProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState(0)
  const [isComplete, setIsComplete] = useState(false)
  
  const steps = DEMO_CONFIG.importSimulation.steps

  useEffect(() => {
    if (currentStep >= steps.length) {
      setIsComplete(true)
      return
    }

    const timer = setTimeout(() => {
      setCurrentStep(prev => prev + 1)
      setProgress(((currentStep + 1) / steps.length) * 100)
    }, DEMO_CONFIG.importSimulation.stepDuration)

    return () => clearTimeout(timer)
  }, [currentStep, steps.length])

  return (
    <Card className="glass w-full max-w-2xl mx-auto">
      <CardContent className="p-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-aurora-violet/20 to-aurora-magenta/20 flex items-center justify-center">
              {isComplete ? (
                <CheckCircle className="w-8 h-8 text-aurora-cyan" />
              ) : (
                <Loader2 className="w-8 h-8 text-aurora-violet animate-spin" />
              )}
            </div>
            
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">
                {isComplete ? "Your Universe is Ready!" : "Building Your Memory Universe"}
              </h2>
              <p className="text-white/70">
                {isComplete 
                  ? "We've organized your memories into a searchable constellation"
                  : "Analyzing and connecting your digital memories..."
                }
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-white/70">
                {isComplete ? "Complete" : `Step ${currentStep + 1} of ${steps.length}`}
              </span>
              <span className="text-white/70">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-3" />
          </div>

          {/* Steps */}
          <div className="space-y-4">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ 
                  opacity: index <= currentStep ? 1 : 0.4,
                  x: 0 
                }}
                transition={{ delay: index * 0.1 }}
                className={`flex items-center justify-between p-4 rounded-lg border ${
                  index < currentStep 
                    ? 'bg-aurora-cyan/5 border-aurora-cyan/20' 
                    : index === currentStep 
                    ? 'bg-aurora-violet/5 border-aurora-violet/20' 
                    : 'bg-white/5 border-white/10'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    index < currentStep 
                      ? 'bg-aurora-cyan/20 text-aurora-cyan'
                      : index === currentStep 
                      ? 'bg-aurora-violet/20 text-aurora-violet' 
                      : 'bg-white/10 text-white/40'
                  }`}>
                    {index < currentStep ? (
                      <CheckCircle className="w-4 h-4" />
                    ) : index === currentStep ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <span className="text-xs font-medium">{index + 1}</span>
                    )}
                  </div>
                  
                  <span className={`font-medium ${
                    index <= currentStep ? 'text-white' : 'text-white/40'
                  }`}>
                    {step.label}
                  </span>
                </div>
                
                {step.count && (
                  <Badge 
                    variant="outline" 
                    className={`${
                      index <= currentStep 
                        ? 'border-aurora-cyan/50 text-aurora-cyan' 
                        : 'border-white/20 text-white/40'
                    }`}
                  >
                    {step.count.toLocaleString()}
                  </Badge>
                )}
              </motion.div>
            ))}
          </div>

          {/* Selected Sources */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-white/70">Connected Sources</h3>
            <div className="flex flex-wrap gap-2">
              {selectedSources.map((source, index) => (
                <motion.div
                  key={source}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Badge 
                    variant="outline"
                    className="border-aurora-cyan/50 text-aurora-cyan bg-aurora-cyan/10"
                  >
                    <CheckCircle className="w-3 h-3 mr-1" />
                    {source}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Complete Actions */}
          <AnimatePresence>
            {isComplete && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="flex flex-col gap-4 pt-4"
              >
                <div className="text-center space-y-2">
                  <div className="flex items-center justify-center gap-2 text-aurora-cyan">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-sm font-medium">
                      {selectedSources.length * 127 + 2796} memories organized into your constellation
                    </span>
                  </div>
                </div>
                
                <Button
                  onClick={onComplete}
                  className="bg-aurora-gradient text-white font-medium hover:opacity-90 transition-opacity"
                >
                  Explore Your Memories
                  <Sparkles className="w-4 h-4 ml-2" />
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </CardContent>
    </Card>
  )
}