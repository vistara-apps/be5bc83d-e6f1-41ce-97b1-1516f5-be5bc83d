
'use client'

import { useState } from 'react'

interface ShareStickerProps {
  variant: 'preview' | 'story'
  content: string
}

export function ShareSticker({ variant, content }: ShareStickerProps) {
  const [isGenerating, setIsGenerating] = useState(false)

  const generateSticker = async () => {
    setIsGenerating(true)
    try {
      // Generate sticker pack
      const response = await fetch('/api/sticker/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content, variant })
      })
      
      if (response.ok) {
        const blob = await response.blob()
        const url = URL.createObjectURL(blob)
        
        // Create download link
        const a = document.createElement('a')
        a.href = url
        a.download = 'fortune-sticker.png'
        a.click()
        
        URL.revokeObjectURL(url)
      }
    } catch (error) {
      console.error('Failed to generate sticker:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const shareToFarcaster = () => {
    const text = encodeURIComponent(`My fortune cookie says: "${content}" 🥠`)
    const url = `https://warpcast.com/~/compose?text=${text}`
    window.open(url, '_blank')
  }

  return (
    <div className="bg-surface rounded-lg p-4 card-shadow">
      <div className="flex flex-col items-center space-y-4">
        {/* Preview */}
        <div className="w-full max-w-[200px] aspect-[9/16] bg-gradient-to-br from-primary to-accent rounded-lg p-4 text-white text-center flex flex-col justify-center">
          <div className="text-2xl mb-2">🥠</div>
          <p className="text-sm font-medium leading-relaxed">
            {content || 'Your fortune here'}
          </p>
          <div className="mt-2 text-xs opacity-70">CookieCaster</div>
        </div>

        {/* Actions */}
        <div className="flex space-x-2">
          <button
            onClick={generateSticker}
            disabled={isGenerating || !content}
            className="px-4 py-2 bg-primary text-white rounded-md text-sm font-semibold hover:bg-accent transition-colors disabled:opacity-50"
          >
            {isGenerating ? 'Generating...' : 'Download 10-Pack'}
          </button>
          
          <button
            onClick={shareToFarcaster}
            disabled={!content}
            className="px-4 py-2 bg-purple-600 text-white rounded-md text-sm font-semibold hover:bg-purple-700 transition-colors disabled:opacity-50"
          >
            Share to Farcaster
          </button>
        </div>
      </div>
    </div>
  )
}
