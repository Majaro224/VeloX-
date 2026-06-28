import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Check } from 'lucide-react'

const initialForm = { name: '', email: '', date: '' }

function ReserveModal({ open, onClose, carName = 'Apex GT' }) {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  function handleClose() {
    onClose()
    setTimeout(() => {
      setSubmitted(false)
      setForm(initialForm)
    }, 250)
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  const isValid = form.name.trim() && form.email.trim() && form.date

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-bg/80 backdrop-blur-sm"
            onClick={handleClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            className="relative w-full max-w-md bg-panel border border-line rounded-2xl p-7 shadow-2xl"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              onClick={handleClose}
              className="absolute top-5 right-5 text-muted hover:text-text transition-colors"
              aria-label="Close"
            >
              <X size={20} />
            </button>

            {!submitted ? (
              <>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-2">Reserve</p>
                <h2 className="font-display text-2xl font-semibold mb-1">Test drive the {carName}</h2>
                <p className="text-muted text-sm mb-6">
                  Pick a date. We'll bring the car to you, no dealership required.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-1.5">
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Jordan Reyes"
                      className="w-full bg-panel-light border border-line rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-accent transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-1.5">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="jordan@email.com"
                      className="w-full bg-panel-light border border-line rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-accent transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="date" className="block text-sm font-medium mb-1.5">
                      Preferred date
                    </label>
                    <input
                      id="date"
                      type="date"
                      required
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full bg-panel-light border border-line rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-accent transition-colors [color-scheme:dark]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={!isValid}
                    className="w-full mt-2 bg-accent text-bg font-medium text-sm rounded-lg py-3 transition-colors hover:bg-accent-dim disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Confirm reservation
                  </button>
                </form>
              </>
            ) : (
              <motion.div
                className="py-6 flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="w-14 h-14 rounded-full bg-accent/15 border border-accent flex items-center justify-center mb-5">
                  <Check size={24} className="text-accent" />
                </div>
                <h2 className="font-display text-xl font-semibold mb-1.5">You're booked</h2>
                <p className="text-muted text-sm max-w-xs">
                  We've sent a confirmation to {form.email}. Expect a call to lock in your time slot.
                </p>
                <button
                  onClick={handleClose}
                  className="mt-6 text-sm font-medium text-accent hover:text-accent-dim transition-colors"
                >
                  Done
                </button>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default ReserveModal
