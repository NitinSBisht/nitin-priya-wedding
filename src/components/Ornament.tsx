export function Ornament({ className = '' }: { className?: string }) {
  return (
    <div className={`ornament flex items-center justify-center gap-3 text-gold ${className}`} aria-hidden="true">
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold" />
      <span className="text-xl">❧</span>
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold" />
    </div>
  )
}
