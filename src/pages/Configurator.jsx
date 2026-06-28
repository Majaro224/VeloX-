import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ColorPicker, WheelPicker } from '../components/ConfiguratorControls'
import SpecChip from '../components/SpecChip'
import { exteriorColors, wheelOptions, basePrice } from '../data/configuratorOptions'
import { flagship } from '../data/inventory'
import { formatPrice } from '../lib/format'

function Configurator({ onReserveClick }) {
  const [color, setColor] = useState(exteriorColors[0])
  const [wheel, setWheel] = useState(wheelOptions[0])

  const totalPrice = useMemo(
    () => basePrice + color.price + wheel.price,
    [color, wheel]
  )

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-6 md:px-10">
      <div className="mb-10">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-3">Build yours</p>
        <h1 className="font-display text-3xl md:text-4xl font-semibold">{flagship.name}</h1>
      </div>

      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-8">
        <div className="relative bg-panel border border-line rounded-2xl overflow-hidden aspect-[4/3] lg:aspect-auto lg:h-[560px]">
          <AnimatePresence mode="wait">
            <motion.img
              key={color.id}
              src={color.image}
              alt={`${flagship.name} in ${color.name}`}
              className="w-full h-full object-cover"
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            />
          </AnimatePresence>

          <div className="absolute top-5 left-5 flex gap-5 bg-bg/70 backdrop-blur-md border border-line rounded-full px-4 py-2">
            <SpecChip label="0-60" value={`${flagship.zeroToSixty}s`} accent />
            <SpecChip label="Range" value={`${flagship.range}mi`} />
          </div>
        </div>

        <div className="flex flex-col">
          <div className="bg-panel border border-line rounded-2xl p-6 space-y-7">
            <ColorPicker options={exteriorColors} selected={color} onSelect={setColor} />
            <div className="border-t border-line" />
            <WheelPicker options={wheelOptions} selected={wheel} onSelect={setWheel} />
          </div>

          <div className="mt-6 bg-panel border border-line rounded-2xl p-6">
            <div className="flex items-baseline justify-between mb-1">
              <span className="text-muted text-sm">Estimated price</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={totalPrice}
                  className="font-mono text-2xl font-medium text-accent"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.2 }}
                >
                  {formatPrice(totalPrice)}
                </motion.span>
              </AnimatePresence>
            </div>
            <p className="text-muted text-xs mb-5">Before incentives and destination fee.</p>

            <button
              onClick={onReserveClick}
              className="w-full bg-accent text-bg font-medium text-sm rounded-lg py-3.5 transition-colors hover:bg-accent-dim"
            >
              Reserve Test Drive
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Configurator
