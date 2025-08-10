
import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function GET(request: NextRequest) {
  try {
    // Get current context for personalized fortune
    const today = new Date().toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })

    const prompt = `Generate a witty, uplifting fortune cookie message for ${today}. 
    Make it relevant to current events, weather, or trending topics. 
    Keep it under 50 words and make it shareable. 
    Include a subtle reference to blockchain or crypto culture if possible.
    Be optimistic and clever.`

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are a wise fortune cookie writer who creates modern, relevant, and shareable fortunes."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 100,
      temperature: 0.9,
    })

    const fortune = completion.choices[0]?.message?.content?.trim()

    if (!fortune) {
      throw new Error('No fortune generated')
    }

    return NextResponse.json({
      content: fortune,
      seedTopic: 'daily',
      createdAt: new Date().toISOString(),
    })

  } catch (error) {
    console.error('Fortune generation error:', error)
    
    // Fallback fortunes
    const fallbackFortunes = [
      "Today's gas fees are low, but your spirits should be high! 🚀",
      "Diamond hands lead to golden opportunities. HODL your dreams! 💎",
      "Your next transaction will bring unexpected joy. Trust the process! ⚡",
      "The blockchain remembers everything, including your potential for greatness! 🔗",
      "Bulls and bears come and go, but your inner strength is immutable! 📈"
    ]
    
    const randomFortune = fallbackFortunes[Math.floor(Math.random() * fallbackFortunes.length)]
    
    return NextResponse.json({
      content: randomFortune,
      seedTopic: 'fallback',
      createdAt: new Date().toISOString(),
    })
  }
}
