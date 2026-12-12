import { forwardRef } from 'react'
import { motion } from 'framer-motion'

const Button = forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    className = '',
    children,
    type = 'button',
    ...props
  },
  ref
) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[-0.01em] transition-colors duration-200 select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:opacity-45 disabled:pointer-events-none'

  const variants = {
    primary: 'bg-fg text-ink hover:bg-white',
    ghost: 'border border-white/15 bg-white/[0.02] text-fg hover:border-white/35 hover:bg-white/[0.06]',
  }

  const sizes = {
    sm: 'min-h-[44px] px-5 text-sm',
    md: 'min-h-[44px] px-6 py-2.5 text-sm md:text-[15px]',
  }

  return (
    <motion.button
      ref={ref}
      type={type}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
})

export default Button
