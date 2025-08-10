
'use client'

import type { ReactNode } from 'react'

interface MiniAppFrameProps {
  children: ReactNode
  variant?: 'default' | 'giftOverlay'
}

export function MiniAppFrame({ children, variant = 'default' }: MiniAppFrameProps) {
  return (
    <div className={`
      w-full min-h-screen
      ${variant === 'giftOverlay' ? 'relative' : ''}
    `}>
      {children}
      
      {variant === 'giftOverlay' && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-surface rounded-lg p-6 m-4 card-shadow">
            <div className="text-center">
              <div className="text-4xl mb-4">🎁</div>
              <h3 className="text-lg font-semibold mb-2">Gift Cookie Sent!</h3>
              <p className="text-body text-gray-600">Your friend will receive a notification</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
