const HIGHLIGHTS = [
  { label: 'Drivers', value: '40mm Beryllium drivers' },
  { label: 'Endurance', value: '60h battery' },
  { label: 'Isolation', value: '6-mic adaptive ANC' },
  { label: 'Mass', value: '248 g' },
]

export default function SpecsBar() {
  return (
    <div className="pointer-events-auto w-full rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl">
      <dl className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10">
        {HIGHLIGHTS.map((item) => (
          <div key={item.label} className="px-4 py-3.5 md:px-6 md:py-4">
            <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              {item.label}
            </dt>
            <dd className="mt-1 text-sm md:text-[15px] font-medium text-fg">{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
