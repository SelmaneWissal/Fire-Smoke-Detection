'use client'

import { useState } from 'react'
import { Flame } from 'lucide-react'
import KPICards from '@/components/KPICards'
import ImageUploader from '@/components/ImageUploader'
import ResultsDisplay from '@/components/ResultsDisplay'

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [results, setResults] = useState<{
    class: string
    confidence: number
    riskLevel: 'high' | 'medium' | 'low'
  } | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleImageSelect = (file: File | null) => {
    setError(null)
    setResults(null)

    if (!file) {
      setSelectedImage(null)
      setImagePreview(null)
      return
    }

    // Validate file type
    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      setError('Only JPG and PNG images are accepted')
      return
    }

    setSelectedImage(file)

    // Create preview
    const reader = new FileReader()
    reader.onloadend = () => {
      setImagePreview(reader.result as string)
    }
    reader.readAsDataURL(file)
  }

  const handleAnalyze = async () => {
  if (!selectedImage) {
    setError('Please select an image first')
    return
  }

  setIsAnalyzing(true)
  setError(null)

  try {
    const formData = new FormData()
    formData.append('image', selectedImage)

    // Appel API Flask
    const response = await fetch('http://localhost:5000/predict', {
      method: 'POST',
      body: formData,
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    
    setResults({
      class: data.class,
      confidence: data.confidence,
      riskLevel: data.riskLevel,
    })
  } catch (err) {
    setError('Failed to analyze image. Is the backend running?')
    console.error(err)
  } finally {
    setIsAnalyzing(false)
  }
}

  return (
    <main className="min-h-screen bg-background overflow-auto">
      <div className="p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <Flame size={48} className="text-primary" />
            <h1 className="text-5xl md:text-6xl font-bold text-foreground">
              Fire & Smoke Detection
            </h1>
          </div>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Advanced AI-powered detection system for fire and smoke identification
          </p>
        </div>

        {/* KPI Cards */}
        <KPICards />

        {/* Main Content */}
        <div className="space-y-8">
          {/* Upload Section - Full Width */}
          <div>
            <ImageUploader
              onImageSelect={handleImageSelect}
              imagePreview={imagePreview}
              isAnalyzing={isAnalyzing}
              onAnalyze={handleAnalyze}
              selectedImage={selectedImage}
            />
          </div>

          {/* Results Section - Full Width */}
          <div>
            {error && (
              <div className="bg-destructive/10 border border-destructive rounded-lg p-4 shadow-sm">
                <p className="text-sm text-destructive">{error}</p>
              </div>
            )}

            {results && <ResultsDisplay results={results} />}

            {!results && !error && (
              <div className="bg-secondary rounded-lg p-6 text-center border border-border shadow-sm">
                <p className="text-muted-foreground">
                  Upload an image and click &quot;Analyze&quot; to see results
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
