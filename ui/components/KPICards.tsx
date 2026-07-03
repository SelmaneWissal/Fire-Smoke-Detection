'use client'

import { Flame, Database, Cpu, Zap, BarChart3, Code } from 'lucide-react'

interface KPIData {
  label: string
  value: string
  subtext?: string
  icon: React.ReactNode
  color: string
}

export default function KPICards() {
  const kpiData: KPIData[] = [
    {
      label: 'Project Name',
      value: 'Fire & Smoke Detector',
      icon: <Flame size={24} />,
      color: 'bg-destructive',
    },
    {
      label: 'Model Architecture',
      value: 'MobileNetV2',
      subtext: '3 classes: Fire, Smoke, Normal',
      icon: <Cpu size={24} />,
      color: 'bg-accent',
    },
    {
      label: 'Dataset Size',
      value: '~42,000',
      subtext: 'images per class',
      icon: <Database size={24} />,
      color: 'bg-primary',
    },
    {
      label: 'Model Accuracy',
      value: '97.6%',
      subtext: 'validation accuracy',
      icon: <BarChart3 size={24} />,
      color: 'bg-chart-4',
    },
    {
      label: 'Input Size',
      value: '224 × 224',
      subtext: 'pixels with 3 channels',
      icon: <Zap size={24} />,
      color: 'bg-chart-2',
    },
    {
      label: 'Model Version',
      value: 'v2.1',
      subtext: 'Fire & Smoke Detection System v1.0',
      icon: <Code size={24} />,
      color: 'bg-chart-5',
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
      {kpiData.map((kpi, index) => (
        <div
          key={index}
          className="bg-card rounded-lg border border-border p-5 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-xs font-semibold text-muted-foreground uppercase mb-1">
                {kpi.label}
              </p>
              <p className="text-xl font-bold text-foreground mb-1">{kpi.value}</p>
              {kpi.subtext && (
                <p className="text-xs text-muted-foreground">{kpi.subtext}</p>
              )}
            </div>
            <div className={`${kpi.color} text-white p-2 rounded-lg flex items-center justify-center`}>
              {kpi.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
