import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import SpecChip from './SpecChip'
import { formatPrice } from '../lib/format'

function CarCard({ car, index }) {
  return (
    <motion.article
      className="group relative bg-panel border border-line rounded-2xl overflow-hidden"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-panel via-transparent to-transparent opacity-80" />
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-semibold">{car.name}</h3>
            <p className="text-muted text-sm mt-0.5">{car.tagline}</p>
          </div>
          <div className="shrink-0 w-9 h-9 rounded-full border border-line flex items-center justify-center transition-colors group-hover:border-accent group-hover:text-accent">
            <ArrowUpRight size={16} />
          </div>
        </div>

        <div className="mt-5 flex items-center gap-5 border-t border-line pt-4">
          <SpecChip label="0-60" value={`${car.zeroToSixty}s`} accent />
          <SpecChip label="Range" value={`${car.range}mi`} />
        </div>

        <p className="mt-4 font-mono text-sm text-text">{formatPrice(car.price)}</p>
      </div>
    </motion.article>
  )
}

export default CarCard
