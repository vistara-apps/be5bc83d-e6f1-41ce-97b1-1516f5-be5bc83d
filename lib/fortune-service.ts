
import { supabase } from './supabase'
import type { Fortune, User, ScheduledFortune, GiftedCookie } from './supabase'

export class FortuneService {
  static async createUser(walletAddress: string, farcasterFid?: string): Promise<User> {
    const { data, error } = await supabase
      .from('users')
      .insert({
        walletAddress,
        farcasterFid,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
      })
      .select()
      .single()

    if (error) throw error
    return data
  }

  static async getUserByWallet(walletAddress: string): Promise<User | null> {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('walletAddress', walletAddress)
      .single()

    if (error && error.code !== 'PGRST116') throw error
    return data
  }

  static async canGetFreeCookie(walletAddress: string): Promise<boolean> {
    const user = await this.getUserByWallet(walletAddress)
    if (!user?.lastFreeCookieAt) return true

    const lastCookie = new Date(user.lastFreeCookieAt)
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    return lastCookie < today
  }

  static async saveFortune(fortune: Omit<Fortune, 'id'>): Promise<Fortune> {
    const { data, error } = await supabase
      .from('fortunes')
      .insert(fortune)
      .select()
      .single()

    if (error) throw error
    return data
  }

  static async scheduleEventName(
    fortuneId: string,
    userWallet: string,
    triggerAt: string,
    payTxHash: string
  ): Promise<ScheduledFortune> {
    const { data, error } = await supabase
      .from('scheduled_fortunes')
      .insert({
        fortuneId,
        userWallet,
        triggerAt,
        status: 'pending',
        payTxHash
      })
      .select()
      .single()

    if (error) throw error
    return data
  }

  static async createGift(
    fortuneId: string,
    fromWallet: string,
    toWallet: string,
    payTxHash: string
  ): Promise<GiftedCookie> {
    const { data, error } = await supabase
      .from('gifted_cookies')
      .insert({
        fortuneId,
        fromWallet,
        toWallet,
        payTxHash,
        redeemStatus: 'locked'
      })
      .select()
      .single()

    if (error) throw error
    return data
  }

  static async redeemGift(giftId: string): Promise<GiftedCookie> {
    const { data, error } = await supabase
      .from('gifted_cookies')
      .update({
        redeemStatus: 'unlocked',
        redeemAt: new Date().toISOString()
      })
      .eq('id', giftId)
      .select()
      .single()

    if (error) throw error
    return data
  }
}
