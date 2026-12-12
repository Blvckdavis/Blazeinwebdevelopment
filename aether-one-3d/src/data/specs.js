export const SPEC_TABS = [
  {
    id: 'acoustics',
    label: 'Acoustics',
    rows: [
      { label: 'Transducer', value: '40 mm vapour-deposited beryllium dome' },
      { label: 'Frequency Response', value: '4 Hz – 40,000 Hz (−3 dB)' },
      { label: 'Total Harmonic Distortion', value: '< 0.05% @ 1 kHz, 100 dB SPL' },
      { label: 'Acoustic Architecture', value: 'Closed-back CNC acoustic chamber with rear vent' },
      { label: 'Noise Cancellation', value: '6-mic hybrid adaptive ANC, up to −48 dB' },
      { label: 'Transparency Mode', value: 'Dual-beam pass-through, < 0.8 ms latency' },
    ],
  },
  {
    id: 'spatial',
    label: 'Spatial',
    rows: [
      { label: 'Spatial Engine', value: 'Aether S1 dedicated DSP, 48-bit internal pipeline' },
      { label: 'Head Tracking', value: '9-axis IMU sampled at 1,000 Hz' },
      { label: 'Object Rendering', value: 'Up to 7.1.4 discrete virtual channels' },
      { label: 'HRTF Profile', value: 'Ear-geometry acoustic scan via companion calibration' },
      { label: 'Wireless Codecs', value: 'Bluetooth 5.4, aptX Lossless, AAC, SBC, LE Audio' },
      { label: 'Wired Lossless', value: 'USB-C DAC 32-bit / 384 kHz, 3.5 mm balanced analog' },
    ],
  },
  {
    id: 'power',
    label: 'Power',
    rows: [
      { label: 'Battery Endurance (ANC On)', value: '60 hours continuous playback' },
      { label: 'Battery Endurance (Spatial + ANC)', value: '46 hours continuous playback' },
      { label: 'Fast Charge', value: '10 minutes via USB-C PD → 8 hours listening' },
      { label: 'Full Charge Time', value: '1 hour 15 minutes (30 W USB-C)' },
      { label: 'Standby Drain', value: 'Auto deep-sleep after 12 minutes off-head' },
      { label: 'Cell Chemistry', value: 'Dual 820 mAh field-serviceable lithium packs' },
    ],
  },
  {
    id: 'build',
    label: 'Build',
    rows: [
      { label: 'Headband Chassis', value: 'Grade 5 CNC-machined titanium spring arc' },
      { label: 'Ear Cup Housing', value: 'Bead-blasted forged magnesium-aluminium alloy' },
      { label: 'Ear Cushions', value: 'Acoustic memory foam wrapped in perforated lambskin' },
      { label: 'Mass', value: '248 g (excluding detachable cable)' },
      { label: 'Ingress Protection', value: 'IPX4 sealed microphone ports and USB-C cavity' },
      { label: 'In the Box', value: 'AETHER ONE, braided USB-C to USB-C, 3.5 mm cable, milled case' },
    ],
  },
]
