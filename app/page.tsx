
'use client'

import { useMiniKit, useAddFrame, useOpenUrl, useNotification } from '@coinbase/onchainkit/minikit'
import { ConnectWallet, Wallet, WalletDropdown, WalletDropdownDisconnect } from '@coinbase/onchainkit/wallet'
import { Name, Identity, Address, Avatar } from '@coinbase/onchainkit/identity'
import { useEffect, useState, useCallback, useMemo } from 'react'
import { MiniAppFrame } from './components/MiniAppFrame'
import { SmartCookie } from './components/SmartCookie'
import { ShareSticker } from './components/ShareSticker'
import { PayButton } from './components/PayButton'

export default function Home() {
  const { setFrameReady, isFrameReady, context } = useMiniKit()
  const [frameAdded, setFrameAdded] = useState(false)
  const [currentFortune, setCurrentFortune] = useState<string>('')
  const [isLoading, setIsLoading] = useState(false)
  const addFrame = useAddFrame()
  const openUrl = useOpenUrl()
  const sendNotification = useNotification()

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady()
    }
  }, [setFrameReady, isFrameReady])

  const handleAddFrame = useCallback(async () => {
    try {
      const result = await addFrame()
      if (result) {
        setFrameAdded(true)
        console.log('Frame added:', result.url, result.token)
      }
    } catch (error) {
      console.error('Failed to add frame:', error)
    }
  }, [addFrame])

  const saveFrameButton = useMemo(() => {
    if (context && !context.client.added && !frameAdded) {
      return (
        <button
          onClick={handleAddFrame}
          className="px-4 py-2 bg-primary text-white rounded-md text-sm font-semibold hover:bg-accent transition-colors"
        >
          Save Frame
        </button>
      )
    }
    return null
  }, [context, frameAdded, handleAddFrame])

  const generateDailyFortune = useCallback(async () => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/fortune/daily')
      if (response.ok) {
        const data = await response.json()
        setCurrentFortune(data.content)
        
        await sendNotification({
          title: 'Your Daily Fortune Cookie! 🥠',
          body: 'A fresh fortune has been baked just for you'
        })
      }
    } catch (error) {
      console.error('Failed to generate fortune:', error)
    } finally {
      setIsLoading(false)
    }
  }, [sendNotification])

  return (
    <MiniAppFrame>
      <div className="min-h-screen bg-bg">
        {/* Header */}
        <div className="flex justify-between items-center p-4 bg-surface card-shadow">
          <div className="flex items-center space-x-2">
            <div className="text-2xl">🥠</div>
            <h1 className="text-display text-primary">CookieCaster</h1>
          </div>
          
          <div className="flex items-center space-x-2">
            {saveFrameButton}
            
            <Wallet className="z-10">
              <ConnectWallet>
                <Name className="text-inherit" />
              </ConnectWallet>
              <WalletDropdown>
                <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
                  <Avatar />
                  <Name />
                  <Address />
                </Identity>
                <WalletDropdownDisconnect />
              </WalletDropdown>
            </Wallet>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-[420px] mx-auto p-4 space-y-6">
          {/* Daily Fortune Section */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-center">Today's Relevant Cookie</h2>
            
            <SmartCookie 
              variant="daily" 
              content={currentFortune}
              isLoading={isLoading}
            />
            
            <div className="flex justify-center">
              <PayButton
                variant="BasePay"
                amount={0}
                label="Get Daily Fortune"
                onClick={generateDailyFortune}
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Share Section */}
          {currentFortune && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-center">Share Your Fortune</h3>
              <ShareSticker 
                variant="story" 
                content={currentFortune}
              />
            </div>
          )}

          {/* Gift Section */}
          <div className="bg-surface rounded-lg p-6 card-shadow">
            <h3 className="text-lg font-semibold mb-4 text-center">Send a Fortune Cookie</h3>
            <p className="text-body text-gray-600 mb-4 text-center">
              Brighten someone's day with a personalized fortune cookie
            </p>
            <div className="flex justify-center">
              <PayButton
                variant="BasePay"
                amount={0.50}
                label="Send Gift Cookie ($0.50)"
                onClick={() => console.log('Gift flow initiated')}
              />
            </div>
          </div>

          {/* Schedule Section */}
          <div className="bg-surface rounded-lg p-6 card-shadow">
            <h3 className="text-lg font-semibold mb-4 text-center">Schedule Fortune</h3>
            <p className="text-body text-gray-600 mb-4 text-center">
              Get a fortune delivered at the perfect moment
            </p>
            <div className="flex justify-center">
              <PayButton
                variant="BasePay"
                amount={0.10}
                label="Schedule Fortune ($0.10)"
                onClick={() => console.log('Schedule flow initiated')}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-center py-4">
          <button
            onClick={() => openUrl('https://base.org')}
            className="text-sm text-gray-500 hover:text-primary transition-colors"
          >
            Built with MiniKit on Base
          </button>
        </div>
      </div>
    </MiniAppFrame>
  )
}
