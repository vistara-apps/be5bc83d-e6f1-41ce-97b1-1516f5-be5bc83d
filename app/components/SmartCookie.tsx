
'use client'

interface SmartCookieProps {
  variant: 'daily' | 'scheduled' | 'gift'
  content: string
  isLoading?: boolean
}

export function SmartCookie({ variant, content, isLoading = false }: SmartCookieProps) {
  const getIcon = () => {
    switch (variant) {
      case 'daily':
        return '🌅'
      case 'scheduled':
        return '⏰'
      case 'gift':
        return '🎁'
      default:
        return '🥠'
    }
  }

  const getBgColor = () => {
    switch (variant) {
      case 'daily':
        return 'bg-gradient-to-br from-primary to-accent'
      case 'scheduled':
        return 'bg-gradient-to-br from-blue-400 to-blue-600'
      case 'gift':
        return 'bg-gradient-to-br from-pink-400 to-pink-600'
      default:
        return 'bg-gradient-to-br from-primary to-accent'
    }
  }

  if (isLoading) {
    return (
      <div className={`
        ${getBgColor()}
        rounded-lg p-6 card-shadow text-white text-center
        animate-pulse
      `}>
        <div className="text-4xl mb-4">{getIcon()}</div>
        <div className="space-y-2">
          <div className="h-4 bg-white bg-opacity-30 rounded w-3/4 mx-auto"></div>
          <div className="h-4 bg-white bg-opacity-30 rounded w-1/2 mx-auto"></div>
        </div>
      </div>
    )
  }

  return (
    <div className={`
      ${getBgColor()}
      rounded-lg p-6 card-shadow text-white text-center
      animate-fade-in
    `}>
      <div className="text-4xl mb-4">{getIcon()}</div>
      {content ? (
        <p className="text-lg font-medium leading-relaxed">
          {content}
        </p>
      ) : (
        <p className="text-lg font-medium leading-relaxed opacity-70">
          Tap to crack open your fortune cookie
        </p>
      )}
    </div>
  )
}
