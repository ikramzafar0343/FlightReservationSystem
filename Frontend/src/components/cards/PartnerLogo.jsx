export default function PartnerLogo({ name, icon: Icon, monogram }) {
  return (
    <div className="flex flex-col items-center gap-3 shrink-0 w-32 select-none">
      <div className="flex items-center justify-center w-16 h-16 rounded-full border border-border bg-card">
        {Icon ? (
          <Icon className="w-7 h-7 text-accent" aria-hidden />
        ) : (
          <span className="text-sm font-semibold text-accent tracking-tight" aria-hidden>
            {monogram}
          </span>
        )}
      </div>
      <span className="text-sm font-medium text-text-muted text-center leading-tight">
        {name}
      </span>
    </div>
  )
}
