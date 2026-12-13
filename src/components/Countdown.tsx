import { useEffect, useState } from 'react'

const target = new Date('2027-03-04T21:00:00+05:30').getTime()

type Parts = { days: number; hours: number; minutes: number; seconds: number }
function getParts(): Parts {
  const distance = Math.max(0, target - Date.now())
  return {
    days: Math.floor(distance / 86_400_000),
    hours: Math.floor((distance % 86_400_000) / 3_600_000),
    minutes: Math.floor((distance % 3_600_000) / 60_000),
    seconds: Math.floor((distance % 60_000) / 1_000),
  }
}

export function Countdown({ language }: { language: 'hi' | 'en' }) {
  const [time, setTime] = useState<Parts>(getParts)
  useEffect(() => {
    const timer = window.setInterval(() => setTime(getParts()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="countdown-panel mx-auto grid max-w-2xl grid-cols-4 divide-x divide-gold/40 rounded-2xl border border-gold/70 px-3 py-4 text-center shadow-royal sm:px-8 sm:py-5">
      {([
        ['days', language === 'hi' ? 'दिन' : 'Days'], ['hours', language === 'hi' ? 'घंटे' : 'Hours'], ['minutes', language === 'hi' ? 'मिनट' : 'Minutes'], ['seconds', language === 'hi' ? 'सेकंड' : 'Seconds'],
      ] as const).map(([key, label]) => (
        <div key={key} className="px-1 sm:px-3">
          <div className="font-display text-2xl font-semibold text-gold-light sm:text-4xl tabular-nums">
            {String(time[key]).padStart(2, '0')}
          </div>
          <div className="mt-1 text-xs uppercase tracking-[.16em] text-parchment/80 sm:text-sm">{label}</div>
        </div>
      ))}
    </div>
  )
}
