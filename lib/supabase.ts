
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.SUPABASE_URL!
const supabaseKey = process.env.SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseKey)

// Types based on the data model
export interface User {
  walletAddress: string
  farcasterFid?: string
  lastFreeCookieAt?: string
  timezone?: string
}

export interface Fortune {
  id: string
  content: string
  seedTopic: string
  createdAt: string
  imageUrl?: string
}

export interface ScheduledFortune {
  fortuneId: string
  userWallet: string
  triggerAt: string
  status: 'pending' | 'sent' | 'expired'
  payTxHash: string
}

export interface GiftedCookie {
  fortuneId: string
  fromWallet: string
  toWallet: string
  payTxHash: string
  redeemStatus: 'locked' | 'unlocked'
  redeemAt?: string
}
