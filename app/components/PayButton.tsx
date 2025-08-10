
'use client'

interface PayButtonProps {
  variant: 'BasePay' | 'FarcasterPay'
  amount: number
  label: string
  onClick: () => void
  disabled?: boolean
}

export function PayButton({ variant, amount, label, onClick, disabled = false }: PayButtonProps) {
  const getIcon = () => {
    switch (variant) {
      case 'BasePay':
        return '⚡'
      case 'FarcasterPay':
        return '🟣'
      default:
        return '💳'
    }
  }

  const getBgColor = () => {
    switch (variant) {
      case 'BasePay':
        return 'bg-blue-600 hover:bg-blue-700'
      case 'FarcasterPay':
        return 'bg-purple-600 hover:bg-purple-700'
      default:
        return 'bg-primary hover:bg-accent'
    }
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        ${getBgColor()}
        text-white px-6 py-3 rounded-lg font-semibold
        transition-colors flex items-center space-x-2
        disabled:opacity-50 disabled:cursor-not-allowed
        animate-bounce-in
      `}
    >
      <span>{getIcon()}</span>
      <span>{label}</span>
      {amount > 0 && (
        <span className="text-sm opacity-80">${amount.toFixed(2)}</span>
      )}
    </button>
  )
}
