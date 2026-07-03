'use client'

import { Flame, Wind, CheckCircle, HelpCircle } from 'lucide-react'

interface ResultsDisplayProps {
  results: {
    class: string
    confidence: number
    riskLevel: 'high' | 'medium' | 'low'
  }
}

export default function ResultsDisplay({ results }: ResultsDisplayProps) {
  const getClassIcon = (className: string) => {
    switch (className) {
      case 'FIRE':
        return <Flame size={48} className="text-destructive" />
      case 'SMOKE':
        return <Wind size={48} className="text-accent" />
      case 'NORMAL':
        return <CheckCircle size={48} className="text-chart-4" />
      default:
        return <HelpCircle size={48} className="text-muted-foreground" />
    }
  }

  const getClassColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'high':
        return 'bg-destructive/10 border-destructive'
      case 'medium':
        return 'bg-accent/10 border-accent'
      case 'low':
        return 'bg-chart-4/10 border-chart-4'
      default:
        return 'bg-secondary border-border'
    }
  }

  const getProgressColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'high':
        return 'bg-destructive'
      case 'medium':
        return 'bg-accent'
      case 'low':
        return 'bg-chart-4'
      default:
        return 'bg-primary'
    }
  }

  const getTextColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'high':
        return 'text-destructive'
      case 'medium':
        return 'text-accent'
      case 'low':
        return 'text-chart-4'
      default:
        return 'text-primary'
    }
  }

  const confidencePercentage = Math.round(results.confidence * 100)

  return (
    <div className={`rounded-lg border p-6 ${getClassColor(results.riskLevel)} shadow-md`}>
      <h3 className="text-lg font-semibold text-foreground mb-6">Detection Result</h3>

      {/* Class Display */}
      <div className="mb-8 p-4 bg-card rounded-lg border border-border">
        <p className="text-xs font-semibold text-muted-foreground uppercase mb-2">
          Detected Class
        </p>
        <div className="flex items-center gap-4">
          <div>{getClassIcon(results.class)}</div>
          <div>
            <p className={`text-2xl font-bold ${getTextColor(results.riskLevel)}`}>
              {results.class}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {results.riskLevel === 'high' && 'High Risk - Immediate Action Required'}
              {results.riskLevel === 'medium' && 'Medium Risk - Elevated Alert'}
              {results.riskLevel === 'low' && 'Low Risk - Normal Conditions'}
            </p>
          </div>
        </div>
      </div>

      {/* Confidence Score */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <p className="text-sm font-semibold text-foreground">Confidence Score</p>
          <p className={`text-lg font-bold ${getTextColor(results.riskLevel)}`}>
            {confidencePercentage}%
          </p>
        </div>
        <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
          <div
            className={`h-full ${getProgressColor(results.riskLevel)} transition-all duration-500`}
            style={{ width: `${confidencePercentage}%` }}
          />
        </div>
      </div>

      {/* Risk Assessment */}
      <div className="p-4 bg-card rounded-lg border border-border">
        <p className="text-xs font-semibold text-muted-foreground uppercase mb-2">
          Risk Level
        </p>
        <div className="flex gap-2">
          {['low', 'medium', 'high'].map((level) => (
            <div
              key={level}
              className={`flex-1 h-2 rounded-full ${
                level === results.riskLevel
                  ? {
                      low: 'bg-chart-4',
                      medium: 'bg-accent',
                      high: 'bg-destructive',
                    }[level]
                  : 'bg-muted'
              }`}
            />
          ))}
        </div>
        <div className="flex justify-between text-xs text-muted-foreground mt-2">
          <span>Low</span>
          <span>Medium</span>
          <span>High</span>
        </div>
      </div>

      {/* Information */}
      <div className="mt-6 pt-6 border-t border-border">
        <p className="text-xs text-muted-foreground text-center">
          Analysis complete • MobileNetV2 model
        </p>
      </div>
    </div>
  )
}
