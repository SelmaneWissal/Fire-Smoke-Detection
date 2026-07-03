'use client'

import { useRef, useCallback } from 'react'
import { Upload } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ImageUploaderProps {
  onImageSelect: (file: File | null) => void
  imagePreview: string | null
  isAnalyzing: boolean
  onAnalyze: () => void
  selectedImage: File | null
}

export default function ImageUploader({
  onImageSelect,
  imagePreview,
  isAnalyzing,
  onAnalyze,
  selectedImage,
}: ImageUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (file: File) => {
    onImageSelect(file)
  }

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleFileSelect(file)
    }
  }

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.currentTarget.classList.add('bg-red-50', 'border-primary')
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.currentTarget.classList.remove('bg-red-50', 'border-primary')
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault()
      e.currentTarget.classList.remove('bg-red-50', 'border-primary')

      const file = e.dataTransfer.files?.[0]
      if (file && ['image/jpeg', 'image/png'].includes(file.type)) {
        handleFileSelect(file)
      }
    },
    [onImageSelect]
  )

  return (
    <div className="space-y-6">
      {/* Upload Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className="border-2 border-dashed border-border rounded-lg p-8 text-center transition-colors cursor-pointer hover:border-primary bg-secondary shadow-sm"
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png"
          onChange={handleFileInputChange}
          className="hidden"
        />

        <Upload size={48} className="mx-auto text-primary mb-4" />
        <h3 className="text-lg font-semibold text-foreground mb-2">Upload Image</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Drag and drop your image here, or click to select
        </p>
        <p className="text-xs text-muted-foreground">Supported formats: JPG, PNG</p>
      </div>

      {/* Image Preview */}
      {imagePreview && (
        <div className="bg-card rounded-lg border border-border overflow-hidden shadow-md">
          <div className="relative bg-secondary aspect-square flex items-center justify-center">
            <img
              src={imagePreview}
              alt="Preview"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-4">
            <p className="text-sm text-foreground">
              {selectedImage?.name && (
                <>
                  <span className="font-medium">File:</span> {selectedImage.name}
                </>
              )}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              {selectedImage?.size && (
                <>
                  Size: {(selectedImage.size / 1024).toFixed(2)} KB
                </>
              )}
            </p>
          </div>
        </div>
      )}

      {/* Analyze Button */}
      <Button
        onClick={onAnalyze}
        disabled={!selectedImage || isAnalyzing}
        size="lg"
        className="w-full bg-primary hover:bg-accent text-primary-foreground font-semibold shadow-lg transition-all"
      >
        {isAnalyzing ? (
          <>
            <span className="inline-block animate-spin mr-2">⊙</span>
            Analyzing...
          </>
        ) : (
          'Analyze Image'
        )}
      </Button>

      {selectedImage && !imagePreview && (
        <div className="bg-accent/10 border border-accent rounded-lg p-4">
          <p className="text-sm text-accent">Loading image preview...</p>
        </div>
      )}
    </div>
  )
}
