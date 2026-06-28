import { motion } from 'framer-motion'
import CarCard from './CarCard'
import { inventory } from '../data/inventory'

function InventoryGrid() {
  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-24">
      <motion.div
        className="flex items-end justify-between mb-10"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-3">The lineup</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold">Six cars. Zero compromise.</h2>
        </div>
        <p className="hidden md:block text-muted text-sm max-w-xs text-right">
          Every model shares one drivetrain philosophy — instant torque, silent delivery.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {inventory.map((car, index) => (
          <CarCard key={car.id} car={car} index={index} />
        ))}
      </div>
    </section>
  )
}

export default InventoryGrid
