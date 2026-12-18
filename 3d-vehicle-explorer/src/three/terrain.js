// Collision samples use the same two triangles as each rendered heightmap cell.
export const TERRAIN_SIZE = 192
export const CELLS = 160
export const LIMIT = 73
const half = TERRAIN_SIZE / 2
const step = TERRAIN_SIZE / CELLS
export const trailX = z => 6 * Math.sin(z * 0.066) + 2 * Math.sin(z * 0.14)
const heights = new Float32Array((CELLS + 1) ** 2)
for (let row = 0; row <= CELLS; row++) {
  for (let col = 0; col <= CELLS; col++) {
    const x = col * step - half
    const z = row * step - half
    const offTrail = Math.min(1, Math.abs(x - trailX(z)) / 10)
    const rim = Math.max(0, Math.max(Math.abs(x), Math.abs(z)) - 71) / 25
    const ridge = rim * rim * (12 + 5 * Math.sin(x * 0.22 + z * 0.13) + 3 * Math.cos(z * 0.37 - x * 0.17))
    heights[row * (CELLS + 1) + col] =
      ridge + 1.65 * Math.sin(0.087 * z + x * 0.035) + 1.15 * Math.sin(x * 0.13 - z * 0.052) +
      0.52 * Math.sin(x * 0.28 + z * 0.24) + (0.12 + 0.2 * offTrail) * Math.sin(x * 0.84 - z * 0.71)
  }
}
export function snowHeight(x, z) {
  const u = Math.max(0, Math.min(CELLS, (x + half) / step))
  const v = Math.max(0, Math.min(CELLS, (z + half) / step))
  const col = Math.min(CELLS - 1, Math.floor(u))
  const row = Math.min(CELLS - 1, Math.floor(v))
  const a = row * (CELLS + 1) + col
  const b = a + CELLS + 1
  const dx = u - col
  const dz = v - row
  if (dx + dz <= 1) return heights[a] + dx * (heights[a + 1] - heights[a]) + dz * (heights[b] - heights[a])
  return heights[b + 1] + (1 - dx) * (heights[b] - heights[b + 1]) + (1 - dz) * (heights[a + 1] - heights[b + 1])
}

function randomSequence(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}
const random = randomSequence(407)
export const rocks = []
while (rocks.length < 110) {
  const x = (random() - 0.5) * 172
  const z = (random() - 0.5) * 172
  if (Math.abs(x - trailX(z)) < 6) continue
  const r = 0.4 + random() ** 2 * 1.85
  rocks.push({x, z, r, angle: random() * 6.28})
}
