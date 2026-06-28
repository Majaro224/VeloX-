import { motion } from 'framer-motion'
import SpecChip from './SpecChip'
import { flagship } from '../data/inventory'
import { formatPrice } from '../lib/format'

function Hero() {
  return (
    <section className="relative h-screen min-h-[680px] w-full overflow-hidden">
      <motion.img
        src={flagship.image}
        alt={flagship.name}
        className="absolute inset-0 w-full h-full object-cover"
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/30 to-bg/60" />
      <div className="absolute inset-0 bg-gradient-to-r from-bg/70 via-transparent to-transparent" />

      <div className="relative h-full max-w-7xl mx-auto px-6 md:px-10 flex flex-col justify-between pt-28 pb-12">
        <motion.div
          className="flex justify-end"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <div className="flex gap-6 bg-panel/60 backdrop-blur-md border border-line rounded-full px-5 py-2.5">
            <SpecChip label="0-60" value={`${flagship.zeroToSixty}s`} accent />
            <SpecChip label="Range" value={`${flagship.range}mi`} />
            <SpecChip label="From" value={formatPrice(flagship.price)} />
          </div>
        </motion.div>

        <div className="max-w-2xl">
          <motion.p
            className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Now reserving — {flagship.name}
          </motion.p>
          <motion.h1
            className="font-display text-5xl md:text-7xl font-semibold leading-[1.02] text-balance"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
          >
            Electric.
            <br />
            Engineered to disappear.
          </motion.h1>
          <motion.p
            className="mt-6 text-muted text-lg max-w-md"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.7 }}
          >
            No noise, no wasted motion, no friction. Just a car that responds
            the instant you think it.
          </motion.p>
        </div>
      </div>
    </section>
  )
}

export default Hero
