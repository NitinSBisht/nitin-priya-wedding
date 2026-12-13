import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { CalendarDays, Heart, Languages, Sparkles, Volume2, VolumeX } from 'lucide-react'
import { wedding } from './data/weddingDetails'
import { Countdown } from './components/Countdown'
import { EventCard } from './components/EventCard'
import { Ornament } from './components/Ornament'
import { ShareButton } from './components/ShareButton'
import { translations, type Language } from './data/translations'

function App() {
  const [opened, setOpened] = useState(false)
  const [language, setLanguage] = useState<Language>('hi')
  const [isPlaying, setIsPlaying] = useState(false)
  const [audioAvailable, setAudioAvailable] = useState(true)
  const audioRef = useRef<HTMLAudioElement>(null)

  const openInvitation = () => {
    // Starting playback inside this user gesture satisfies most browser autoplay policies.
    void audioRef.current?.play().catch(() => {
      // The guest can start playback with the visible music control if autoplay is blocked.
    })
    setOpened(true)
  }

  const toggleMusic = () => {
    const audio = audioRef.current
    if (!audio || !audioAvailable) return
    if (audio.paused) {
      void audio.play().catch(() => setIsPlaying(false))
    } else {
      audio.pause()
    }
  }
  const t = translations[language]
  const hindi = language === 'hi'

  useEffect(() => {
    document.documentElement.lang = language
    document.title = language === 'hi' ? 'नितिन बिष्ट एवं प्रिया रावत | विवाह निमंत्रण' : 'Nitin & Priya | Wedding Invitation'
  }, [language])

  const LanguageSwitch = () => (
    <div className="fixed left-4 top-4 z-[60] inline-flex items-center gap-1 rounded-full border border-[#d6b66c] bg-[#fffaf0]/95 p-1 shadow-lg backdrop-blur">
      <Languages size={16} className="ml-2 text-[#8b642b]" />
      <button type="button" onClick={() => setLanguage('hi')} aria-pressed={hindi} className={`rounded-full px-3 py-2 text-xs font-semibold transition ${hindi ? 'bg-maroon text-parchment' : 'text-maroon-deep hover:bg-gold-pale'}`}>हिन्दी</button>
      <button type="button" onClick={() => setLanguage('en')} aria-pressed={!hindi} className={`rounded-full px-3 py-2 text-xs font-semibold transition ${!hindi ? 'bg-maroon text-parchment' : 'text-maroon-deep hover:bg-gold-pale'}`}>English</button>
    </div>
  )

  return (
    <>
      <LanguageSwitch />
      <AnimatePresence>
        {!opened && (
          <motion.div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-maroon-deep px-5 py-10" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9 }}>
            <motion.div className="absolute inset-0 bg-cover bg-center opacity-35" style={{ backgroundImage: "url('/images/royal-cover-art.webp')" }} initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 8 }} />
            <motion.div className="relative z-10 w-full max-w-xl rounded-[2rem] border border-gold/80 bg-parchment/95 px-6 py-12 text-center shadow-2xl sm:px-12" initial={{ y: 35, opacity: 0, scale: .96 }} animate={{ y: 0, opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .2 }}>
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-gold bg-maroon-deep text-3xl text-gold-light">❦</div>
              <p className={`font-display text-xs tracking-[.18em] text-gold ${hindi ? 'font-hindi text-base' : 'uppercase tracking-[.28em]'}`}>{t.invitationLabel}</p>
              <h1 className={`mt-5 text-maroon ${hindi ? 'font-hindi text-4xl font-semibold sm:text-5xl' : 'font-script text-6xl sm:text-7xl'}`}>{hindi ? 'नितिन एवं प्रिया' : 'Nitin & Priya'}</h1>
              <Ornament className="my-6" />
              <p className={`text-sm tracking-[.12em] text-ink/70 ${hindi ? 'font-hindi' : 'font-display'}`}>{t.dateShort}</p>
              <button onClick={openInvitation} className={`mt-8 rounded-full border border-gold-light bg-maroon px-9 py-3.5 text-sm text-parchment shadow-lg transition hover:-translate-y-0.5 hover:bg-maroon-deep ${hindi ? 'font-hindi' : 'font-display uppercase tracking-[.15em]'}`}>{t.openInvitation}</button>
              <p className={`mt-4 text-xs italic text-ink/60 ${hindi ? 'font-hindi not-italic' : ''}`}>{t.tapToReveal}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <audio
        ref={audioRef}
        src="/audio/shehnai-instrumental.mp3"
        loop
        autoPlay
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => { setAudioAvailable(false); setIsPlaying(false) }}
      />
      <main className={`min-h-screen overflow-hidden bg-parchment text-ink ${hindi ? 'font-hindi' : ''}`}>
        <button
          type="button"
          onClick={toggleMusic}
          disabled={!audioAvailable}
          aria-pressed={isPlaying}
          aria-label={audioAvailable ? (isPlaying ? (hindi ? 'शहनाई संगीत रोकें' : 'Pause Shehnai music') : (hindi ? 'शहनाई संगीत चलाएँ' : 'Play Shehnai music')) : (hindi ? 'शहनाई ऑडियो फ़ाइल जोड़ें' : 'Add the Shehnai audio file')}
          title={audioAvailable ? (isPlaying ? (hindi ? 'संगीत रोकें' : 'Pause music') : (hindi ? 'संगीत चलाएँ' : 'Play music')) : (hindi ? 'public/audio/shehnai-instrumental.mp3 जोड़ें' : 'Add public/audio/shehnai-instrumental.mp3')}
          className="fixed right-4 top-4 z-[60] inline-flex min-h-11 items-center gap-2 rounded-full border border-[#d6b66c] bg-[#fffaf0]/95 px-4 py-2 text-sm font-semibold text-[#68182a] shadow-lg backdrop-blur transition hover:-translate-y-0.5 hover:bg-white disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
          <span>{!audioAvailable ? (hindi ? 'ऑडियो जोड़ें' : 'Add audio') : isPlaying ? (hindi ? 'शहनाई बंद करें' : 'Mute Shehnai') : (hindi ? 'शहनाई चलाएँ' : 'Play Shehnai')}</span>
        </button>
        <section className="relative mx-auto max-w-6xl px-4 pb-12 pt-24 sm:px-8 sm:pt-20">
          <div className="royal-frame relative overflow-hidden rounded-[2rem] border border-gold/70 bg-[#f8eedc] shadow-royal">
            <div className="absolute inset-0 floral-pattern opacity-30" />
            <motion.div initial={{ opacity: 0, scale: 1.035 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1 }} className="relative">
              <div className="relative">
                <img src="/images/royal-cover-art.webp" alt={t.coverAlt} className="h-[300px] w-full object-cover object-center sm:h-[430px]" />
                <div className="absolute left-1/2 top-[7.5%] w-[min(88%,640px)] -translate-x-1/2 rounded-[1.35rem] border border-[#c5a15b] bg-[#fff8e8]/95 px-4 py-5 text-center shadow-[0_12px_35px_rgba(72,35,15,.16)] backdrop-blur-[2px] sm:px-9 sm:py-6">
                  <p className={`text-[9px] font-semibold tracking-[.14em] text-[#805b2b] sm:text-sm ${hindi ? 'font-hindi text-xs sm:text-base' : 'font-display uppercase sm:tracking-[.25em]'}`}>{hindi ? 'शुभ विवाह' : 'The Wedding Celebration Of'}</p>
                  <p className={`mt-2 whitespace-nowrap leading-[1.12] text-[#68182a] ${hindi ? 'font-hindi text-[clamp(.82rem,3.1vw,2.05rem)] font-bold sm:text-[2rem]' : 'font-script text-[clamp(1.55rem,4.5vw,3.55rem)]'}`}>{hindi ? 'नितिन एवं प्रिया' : 'Nitin & Priya'}</p>
                  <p className={`mt-3 text-[10px] font-semibold tracking-[.08em] text-[#805b2b] sm:text-base ${hindi ? 'font-hindi' : 'font-display'}`}>{t.dateLabel}</p>
                </div>
              </div>
            </motion.div>

            <div className="relative border-t border-gold/60 px-5 py-9 text-center sm:px-12 sm:py-12">
              <p className={`text-xs text-gold sm:text-sm ${hindi ? 'font-hindi text-base' : 'font-display uppercase tracking-[.28em]'}`}>{t.blessings}</p>
              <p className={`mx-auto mt-3 max-w-3xl text-lg font-semibold text-maroon-deep sm:text-2xl ${hindi ? 'font-hindi' : 'font-display'}`}>{t.parents}</p>
              <p className={`mt-4 text-xl italic text-ink/80 sm:text-2xl ${hindi ? 'font-hindi not-italic' : 'font-body'}`}>{t.requestPresence}</p>

              <div className="mx-auto mt-7 grid w-full max-w-5xl grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 sm:gap-7">
                <h1 className={`min-w-0 whitespace-nowrap text-right leading-tight text-maroon ${hindi ? 'font-hindi text-[clamp(1.05rem,4.2vw,3.2rem)] font-bold' : 'font-script text-[clamp(1.45rem,5vw,4.5rem)]'}`}>{hindi ? 'नितिन बिष्ट' : 'Nitin Bisht'}</h1>
                <span className="font-script text-3xl text-gold sm:text-5xl">&</span>
                <h2 className={`min-w-0 whitespace-nowrap text-left leading-tight text-maroon ${hindi ? 'font-hindi text-[clamp(1.05rem,4.2vw,3.2rem)] font-bold' : 'font-script text-[clamp(1.45rem,5vw,4.5rem)]'}`}>{hindi ? 'प्रिया रावत' : 'Priya Rawat'}</h2>
              </div>

              <Ornament className="my-6" />
              <div className={`inline-flex items-center gap-2 rounded-full border border-gold/70 bg-white/50 px-5 py-2 text-sm tracking-[.1em] text-maroon-deep sm:text-base ${hindi ? 'font-hindi' : 'font-display'}`}>
                <CalendarDays size={17} className="text-gold" /> {t.dateLabel}
              </div>
            </div>
          </div>
        </section>

        <section className="relative px-4 pb-14 sm:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-3 flex justify-center text-gold"><Sparkles size={22} /></div>
            <p className={`text-4xl text-maroon sm:text-5xl ${hindi ? 'font-hindi text-2xl font-semibold sm:text-4xl' : 'font-script'}`}>{t.countdownTitle}</p>
            <div className="mt-6 rounded-[2rem] bg-maroon-deep p-1 shadow-royal">
              <div className="rounded-[1.8rem] border border-gold/70 px-3 py-5 sm:px-8 sm:py-7">
                <Countdown language={language} />
                <p className={`mt-4 text-xs text-gold-light ${hindi ? 'font-hindi' : 'font-display uppercase tracking-[.16em]'}`}>{t.untilWedding}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden px-4 pb-24 pt-8 sm:px-8">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#ead8b7]/55 to-transparent" />
          <div className="pointer-events-none absolute left-0 top-20 h-72 w-40 rounded-full bg-[#b88a3b]/[.07] blur-3xl" />
          <div className="pointer-events-none absolute right-0 top-20 h-72 w-40 rounded-full bg-[#741b2b]/[.06] blur-3xl" />
          <div className="relative mx-auto max-w-7xl">
            <div className="mb-10 text-center">
              <p className={`text-xs text-[#a77b31] ${hindi ? 'font-hindi text-sm' : 'font-display uppercase tracking-[.34em]'}`}>{t.celebrationEyebrow}</p>
              <h2 className={`mt-3 text-maroon ${hindi ? 'font-hindi text-3xl font-bold sm:text-5xl' : 'font-script text-6xl sm:text-7xl'}`}>{t.celebrations}</h2>
              <Ornament className="mt-4" />
              <p className={`mx-auto mt-4 max-w-2xl text-xl italic text-[#70594a] ${hindi ? 'font-hindi text-base not-italic sm:text-lg' : 'font-body'}`}>{t.celebrationDescription}</p>
            </div>
            <div className="grid items-stretch gap-7 md:grid-cols-2 xl:grid-cols-3 xl:gap-8">
              {wedding.events.map((event, index) => <EventCard key={event.id} event={event} index={index} language={language} />)}
            </div>
          </div>
        </section>

        <section className="relative border-y border-gold/50 bg-[#f2e5ce] px-4 py-16 text-center sm:px-8">
          <div className="mx-auto max-w-3xl">
            <Heart className="mx-auto text-maroon" size={28} strokeWidth={1.4} />
            <p className={`mt-4 text-maroon sm:text-6xl ${hindi ? 'font-hindi text-2xl font-bold sm:text-4xl' : 'font-script text-5xl'}`}>{t.closing}</p>
            <p className={`mt-5 text-xl italic text-ink/80 ${hindi ? 'font-hindi not-italic' : 'font-body'}`}>{t.withLove}</p>
            <p className={`mt-1 text-2xl font-semibold text-maroon-deep ${hindi ? 'font-hindi' : 'font-display'}`}>{hindi ? 'नितिन बिष्ट एवं प्रिया रावत' : 'Nitin Bisht & Priya Rawat'}</p>
            <Ornament className="my-7" />
            <ShareButton language={language} />
            <p className={`mt-5 text-xs tracking-wide text-ink/60 ${hindi ? 'font-hindi' : ''}`}>{t.shareHint}</p>
          </div>
        </section>

        <footer className="bg-maroon-deep px-4 py-8 text-center text-parchment">
          <p className={`text-4xl text-gold-light ${hindi ? 'font-hindi text-xl font-semibold' : 'font-script'}`}>{t.footer}</p>
          <p className={`mt-2 text-xs text-parchment/70 ${hindi ? 'font-hindi' : 'font-display uppercase tracking-[.25em]'}`}>{hindi ? 'नितिन बिष्ट एवं प्रिया रावत · मार्च २०२७' : 'Nitin & Priya Rawat · March 2027'}</p>
        </footer>
      </main>
    </>
  )
}

export default App
