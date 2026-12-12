import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { COLORWAYS } from '../data/colorways.js'
import Button from './Button.jsx'
import ColorwayPills from './ColorwayPills.jsx'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function PreorderModal({
  open,
  onClose,
  colorwayId,
  onSelectColorway,
  triggerRef,
}) {
  const [qty, setQty] = useState(1)
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [submittedEmail, setSubmittedEmail] = useState('')
  const emailInputRef = useRef(null)

  const selectedColorway = COLORWAYS.find((c) => c.id === colorwayId) ?? COLORWAYS[0]

  useEffect(() => {
    if (!open) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const timer = window.setTimeout(() => {
      emailInputRef.current?.focus()
    }, 30)

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.clearTimeout(timer)
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
      triggerRef?.current?.focus?.()
    }
  }, [open, onClose, triggerRef])

  const handleClose = () => {
    setError('')
    setSubmittedEmail('')
    onClose()
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = email.trim()
    if (!EMAIL_RE.test(trimmed)) {
      setError('Enter a valid email address to hold your allocation.')
      emailInputRef.current?.focus()
      return
    }
    setError('')
    setSubmittedEmail(trimmed)
  }

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="preorder-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{
              opacity: 0,
              scale: 0.96,
              y: 8,
              transition: { duration: 0.15, ease: 'easeOut' },
            }}
            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            className="relative z-10 w-full max-w-lg max-h-[90dvh] overflow-auto rounded-2xl border border-white/12 bg-panel p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  Batch 01 Reservation
                </p>
                <h2
                  id="preorder-modal-title"
                  className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-fg"
                >
                  AETHER ONE
                </h2>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close pre-order modal"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-muted hover:text-fg hover:border-white/25 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <span aria-hidden="true" className="text-lg leading-none">
                  ×
                </span>
              </button>
            </div>

            {submittedEmail ? (
              <div className="mt-8 space-y-6">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5 space-y-2">
                  <p
                    className="font-mono text-xs uppercase tracking-[0.14em]"
                    style={{ color: 'var(--accent)' }}
                  >
                    Allocation Confirmed
                  </p>
                  <p className="text-base font-medium text-fg">
                    Reserved. Confirmation sent to {submittedEmail}.
                  </p>
                  <p className="text-sm text-muted">
                    {qty} × AETHER ONE ({selectedColorway.label}) — ${(549 * qty).toLocaleString()} · Ships Spring 2027.
                  </p>
                </div>

                <div className="flex justify-end">
                  <Button variant="primary" onClick={handleClose}>
                    Done
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-6">
                <div className="space-y-2.5">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                    Finish
                  </span>
                  <ColorwayPills
                    selectedId={colorwayId}
                    onSelect={onSelectColorway}
                    scope="modal"
                  />
                </div>

                <div className="flex items-center justify-between gap-4 border-y border-line py-4">
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                      Quantity
                    </span>
                    <span className="mt-1 block text-xs text-muted">
                      Limit 3 per reservation
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.03] px-2 py-1">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      disabled={qty <= 1}
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="h-9 w-9 rounded-full text-fg hover:bg-white/10 disabled:opacity-35 cursor-pointer transition-colors"
                    >
                      −
                    </button>
                    <span className="w-5 text-center font-mono text-sm text-fg">{qty}</span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      disabled={qty >= 3}
                      onClick={() => setQty((q) => Math.min(3, q + 1))}
                      className="h-9 w-9 rounded-full text-fg hover:bg-white/10 disabled:opacity-35 cursor-pointer transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="preorder-email"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
                  >
                    Email address
                  </label>
                  <input
                    ref={emailInputRef}
                    id="preorder-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="name@domain.example"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (error) setError('')
                    }}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'preorder-email-error' : undefined}
                    className="w-full min-h-[46px] rounded-xl border border-white/15 bg-ink px-4 text-sm text-fg placeholder:text-muted/60 focus:border-white/40 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  />
                  {error && (
                    <p id="preorder-email-error" role="alert" className="text-xs text-[#ff8457]">
                      {error}
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted block">
                      Total due at dispatch
                    </span>
                    <span className="text-xl font-semibold text-fg">
                      ${(549 * qty).toLocaleString()}
                    </span>
                  </div>
                  <Button type="submit" variant="primary">
                    Confirm reservation
                  </Button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
