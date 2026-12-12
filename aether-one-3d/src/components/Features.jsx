import { motion } from 'framer-motion'

const FEATURE_PANELS = [
  {
    index: '01',
    align: 'left',
    eyebrow: 'Acoustic Architecture',
    title: 'Pure beryllium, zero breakup.',
    description:
      'A vapour-deposited 40 mm dome tracks transient peaks without flexing. Dual acoustic vents balance pressure behind the baffle so bass stays tight down to the threshold of hearing.',
    stats: [
      { label: 'Transducer', value: '40 mm Beryllium dome' },
      { label: 'Bandwidth', value: '4 Hz – 40 kHz' },
      { label: 'Distortion', value: '< 0.05% THD' },
    ],
  },
  {
    index: '02',
    align: 'right',
    eyebrow: 'Spatial Engine',
    title: 'Anchored to the room, not your head.',
    description:
      'A dedicated 48-bit DSP pairs with a 9-axis IMU to keep every stem fixed in three-dimensional space as you turn, calibrated to your exact ear geometry.',
    stats: [
      { label: 'Head Tracking', value: '1,000 Hz IMU' },
      { label: 'Calibration', value: 'Personalised HRTF' },
      { label: 'Renderer', value: '7.1.4 object audio' },
    ],
  },
  {
    index: '03',
    align: 'left',
    eyebrow: '60-Hour Battery',
    title: 'Days of silence on one charge.',
    description:
      'Dual lithium cells nest evenly inside the titanium yoke geometry. Ten minutes on a standard USB-C adapter restores eight hours of adaptive noise cancellation.',
    stats: [
      { label: 'Endurance', value: '60h ANC on' },
      { label: 'Rapid Charge', value: '10 min → 8h' },
      { label: 'Interface', value: 'USB-C 30W PD' },
    ],
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 260, damping: 30 },
  },
}

export default function Features() {
  return (
    <section id="features" className="relative pointer-events-none">
      {FEATURE_PANELS.map((panel) => {
        const isRight = panel.align === 'right'
        return (
          <div
            key={panel.index}
            className="min-h-[110vh] flex items-center py-32"
          >
            <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                className={`pointer-events-auto max-w-[440px] rounded-2xl border border-white/[0.06] bg-ink/60 backdrop-blur-md p-6 md:p-8 ${
                  isRight ? 'md:ml-auto' : ''
                }`}
              >
                <motion.div variants={itemVariants} className="flex items-baseline gap-4">
                  <span
                    className="font-mono text-2xl md:text-3xl font-medium tracking-[-0.02em] transition-colors duration-300"
                    style={{ color: 'var(--accent)' }}
                  >
                    {panel.index}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                    {panel.eyebrow}
                  </span>
                </motion.div>

                <motion.h2
                  variants={itemVariants}
                  className="mt-5 text-3xl md:text-5xl font-semibold tracking-[-0.03em] leading-[1.04] text-fg"
                >
                  {panel.title}
                </motion.h2>

                <motion.p
                  variants={itemVariants}
                  className="mt-5 max-w-[60ch] text-base leading-relaxed text-muted"
                >
                  {panel.description}
                </motion.p>

                <motion.dl
                  variants={itemVariants}
                  className="mt-8 divide-y divide-line border-t border-b border-line"
                >
                  {panel.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="flex items-baseline justify-between gap-4 py-3.5"
                    >
                      <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                        {stat.label}
                      </dt>
                      <dd className="text-sm md:text-[15px] font-medium text-fg text-right">
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </motion.dl>
              </motion.div>
            </div>
          </div>
        )
      })}
    </section>
  )
}
