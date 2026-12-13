import { Share2 } from 'lucide-react'
import type { Language } from '../data/translations'
import { translations } from '../data/translations'

export function ShareButton({ language }: { language: Language }) {
  const t = translations[language]
  const share = async () => {
    const url = window.location.href
    const shareText = t.shareMessage
    if (navigator.share) {
      try { await navigator.share({ title: language === 'hi' ? 'नितिन एवं प्रिया — विवाह निमंत्रण' : 'Nitin & Priya — Wedding Invitation', text: shareText, url }) } catch { /* Share sheet dismissed by guest. */ }
      return
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(`${shareText} ${url}`)}`, '_blank', 'noopener,noreferrer')
  }
  return (
    <button onClick={share} className="inline-flex items-center justify-center gap-2 rounded-full border border-gold-light bg-gold px-7 py-3.5 font-display text-base font-semibold text-maroon-deep shadow-lg transition hover:-translate-y-0.5 hover:bg-gold-light">
      <Share2 size={18} /> {t.share}
    </button>
  )
}
