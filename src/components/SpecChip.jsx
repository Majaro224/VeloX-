function SpecChip({ label, value, accent = false }) {
  return (
    <div className="flex items-baseline gap-1.5 font-mono text-xs">
      <span className="text-muted uppercase tracking-wider">{label}</span>
      <span className={accent ? 'text-accent' : 'text-text'}>{value}</span>
    </div>
  )
}

export default SpecChip
