'use client'

import { Flame } from 'lucide-react'

export default function Sidebar() {
  return (
    <aside className="w-64 bg-sidebar text-sidebar-foreground p-6 hidden md:flex flex-col border-r border-sidebar-border shadow-lg">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 bg-primary rounded-lg">
          <Flame size={24} className="text-white" />
        </div>
        <h2 className="text-xl font-bold text-primary">FireDetect</h2>
      </div>

      <nav className="flex-1">
        <h3 className="text-sm font-semibold text-sidebar-accent mb-4 uppercase">
          Project Information
        </h3>

        <div className="space-y-6">
          <div>
            <p className="text-xs font-semibold text-sidebar-accent uppercase mb-2">
              Project Name
            </p>
            <p className="text-sm text-sidebar-foreground font-medium">Fire & Smoke Detector</p>
          </div>

          <div>
            <p className="text-xs font-semibold text-sidebar-accent uppercase mb-2">
              Dataset Used
            </p>
            <p className="text-sm text-sidebar-foreground font-medium">ImageNet-derived custom dataset</p>
            <p className="text-xs text-muted-foreground mt-1">~5,000 images per class</p>
          </div>

          <div>
            <p className="text-xs font-semibold text-sidebar-accent uppercase mb-2">
              Model Architecture
            </p>
            <p className="text-sm text-sidebar-foreground font-medium">MobileNetV2</p>
            <p className="text-xs text-muted-foreground mt-1">3 output classes: Fire, Smoke, Normal</p>
          </div>

          <div>
            <p className="text-xs font-semibold text-sidebar-accent uppercase mb-2">
              Input Size
            </p>
            <p className="text-sm text-sidebar-foreground font-medium">224 × 224 × 3</p>
          </div>

          <div>
            <p className="text-xs font-semibold text-sidebar-accent uppercase mb-2">
              Accuracy
            </p>
            <p className="text-sm text-sidebar-foreground font-medium">94.2%</p>
          </div>

          <div>
            <p className="text-xs font-semibold text-sidebar-accent uppercase mb-2">
              Model Version
            </p>
            <p className="text-sm text-sidebar-foreground font-medium">v2.1</p>
          </div>
        </div>
      </nav>

      <div className="pt-6 border-t border-sidebar-border">
        <p className="text-xs text-muted-foreground text-center">
          Fire & Smoke Detection System v1.0
        </p>
      </div>
    </aside>
  )
}
