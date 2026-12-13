import { motion } from 'framer-motion'
import { Clock3, MapPin, Navigation } from 'lucide-react'
import type { wedding } from '../data/weddingDetails'
import type { Language } from '../data/translations'
import { translations } from '../data/translations'
import { Ornament } from './Ornament'

type Event = (typeof wedding.events)[number]

export function EventCard({ event, index, language }: { event: Event; index: number; language: Language }) {
  const t = translations[language]
  const copy = t.events[event.id as keyof typeof t.events]
  const localizedTime = (time: string) => language === 'hi'
    ? time.replace('10:00 AM', 'प्रातः १०:०० बजे').replace('2:00 PM', 'दोपहर २:०० बजे').replace('9:00 PM', 'रात्रि ९:०० बजे').replace('11:00 AM', 'प्रातः ११:०० बजे').replace('3:00 PM', 'दोपहर ३:०० बजे').replace('7:00 PM onwards', 'सायं ७:०० बजे से').replace(' – ', ' से ')
    : time

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay: index * 0.1 }}
      className="event-card group flex h-full min-h-[690px] flex-col overflow-hidden rounded-[1.65rem] border border-[#c39a51] bg-[#fffaf0] shadow-royal"
    >
      <div className="event-art relative h-[218px] shrink-0 overflow-hidden border-b border-gold/60 bg-[#f3e4c7] sm:h-[230px]">
        <img src={event.image} alt={copy.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.045]" loading="lazy" onError={(e) => { e.currentTarget.src = '/images/royal-cover-art.webp' }} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#4b101b]/20 via-transparent to-[#fff8e8]/10" />
        <span className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#e5c77e] bg-[#741b2b] px-6 py-1.5 font-display text-sm tracking-wide text-[#fff8e9] shadow-[0_4px_12px_rgba(55,10,18,.25)]">{t.day[index]}</span>
      </div>
      <div className="flex flex-1 flex-col px-5 pb-5 pt-6 text-center sm:px-6 sm:pb-6">
        <p className="font-display text-xs tracking-[.16em] text-[#a77b31]">{language === 'hi' ? ['०३ मार्च २०२७','०४ मार्च २०२७','०५ मार्च २०२७'][index] : event.day}</p>
        <h3 className="mt-2 min-h-[3.6rem] font-display text-[1.55rem] font-semibold leading-tight text-[#571522] sm:text-[1.7rem]">{copy.title}</h3>
        <p className="mx-auto mt-2 min-h-[3.75rem] max-w-[19rem] font-body text-[1.08rem] leading-relaxed text-[#6f5a4a]">{copy.description}</p>
        <Ornament className="my-5" />
        <div className="event-details flex-1 space-y-4 text-left">
          {event.items.map((item, itemIndex) => (
            <div key={item.name} className="flex min-h-[42px] items-start gap-3.5 text-[#40231e]">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#d7b76e] bg-[#f8edda] text-[#9b712e]"><Clock3 size={16} /></span>
              <div className="pt-0.5">
                <p className="font-display text-[1.02rem] font-semibold leading-tight">{copy.items[itemIndex]}</p>
                <p className="mt-1 font-body text-[1rem] text-[#766354]">{localizedTime(item.time)}</p>
              </div>
            </div>
          ))}
          <div className="flex min-h-[54px] items-start gap-3.5 text-[#40231e]">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#d7b76e] bg-[#f8edda] text-[#9b712e]"><MapPin size={16} /></span>
            <p className="pt-1 font-body text-[1rem] leading-relaxed text-[#5e493e]">{copy.venue}</p>
          </div>
        </div>
        <div className="mt-auto pt-6">
          {event.mapUrl ? (
            <a href={event.mapUrl} target="_blank" rel="noreferrer" className="map-button inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border border-[#d6b66c] bg-gradient-to-b from-[#861f32] to-[#5a1422] px-4 py-3 font-display text-[.98rem] font-semibold tracking-wide text-[#fff8e9] shadow-[0_5px_13px_rgba(74,16,27,.2)] transition hover:-translate-y-0.5 hover:from-[#9a2b40] hover:to-[#671827] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#b88a3b] focus:ring-offset-2">
              <Navigation size={16} /> {t.openMaps} <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <div className="inline-flex min-h-[52px] w-full items-center justify-center rounded-full border border-dashed border-[#c8ae7c] bg-[#fbf4e7] px-4 py-3 font-body text-sm italic text-[#826f5c]">{t.directionsSoon}</div>
          )}
        </div>
      </div>
      <div className="h-1.5 shrink-0 bg-gradient-to-r from-[#8a1e31] via-[#e4c77f] to-[#8a1e31]" />
    </motion.article>
  )
}
