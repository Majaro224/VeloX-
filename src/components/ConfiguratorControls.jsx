import { Check } from 'lucide-react'

export function ColorPicker({ options, selected, onSelect }) {
  return (
    <div>
      <div className="flex items-baseline justify-between mb-3">
        <h3 className="font-display text-sm font-semibold">Exterior</h3>
        <span className="text-muted text-xs">{selected.name}</span>
      </div>
      <div className="flex gap-3">
        {options.map((color) => (
          <button
            key={color.id}
            onClick={() => onSelect(color)}
            aria-label={color.name}
            className={`relative w-11 h-11 rounded-full border-2 transition-all ${
              selected.id === color.id ? 'border-accent scale-105' : 'border-line hover:border-muted'
            }`}
            style={{ backgroundColor: color.swatch }}
          >
            {selected.id === color.id && (
              <Check
                size={16}
                className="absolute inset-0 m-auto"
                style={{ color: color.id === 'glacier' ? '#0a0b0d' : '#7df9c4' }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  )
}

export function WheelPicker({ options, selected, onSelect }) {
  return (
    <div>
      <div className="flex items-baseline justify-between mb-3">
        <h3 className="font-display text-sm font-semibold">Wheels</h3>
        <span className="text-muted text-xs">{selected.name}</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {options.map((wheel) => (
          <button
            key={wheel.id}
            onClick={() => onSelect(wheel)}
            className={`text-left px-4 py-3 rounded-xl border transition-colors ${
              selected.id === wheel.id
                ? 'border-accent bg-accent/10'
                : 'border-line bg-panel-light hover:border-muted'
            }`}
          >
            <p className="text-sm font-medium">{wheel.name}</p>
            <p className="text-muted text-xs font-mono mt-0.5">
              {wheel.price === 0 ? 'Included' : `+$${wheel.price.toLocaleString()}`}
            </p>
          </button>
        ))}
      </div>
    </div>
  )
}
