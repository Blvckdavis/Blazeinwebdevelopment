import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { PARTS } from '../data/parts.js'

/**
 * DOM overlay rendering non-overlapping callout pills and SVG leader lines.
 */
export function PartLabelsOverlay({ labelDomRef }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
      aria-hidden="true"
    >
      <svg className="absolute inset-0 h-full w-full">
        {PARTS.map((part) => (
          <g key={part.id}>
            <line
              ref={(el) => {
                if (!labelDomRef.current[part.id]) labelDomRef.current[part.id] = {}
                labelDomRef.current[part.id].line = el
              }}
              stroke="rgba(255, 255, 255, 0.35)"
              strokeWidth="1"
              style={{ visibility: 'hidden' }}
            />
            <circle
              ref={(el) => {
                if (!labelDomRef.current[part.id]) labelDomRef.current[part.id] = {}
                labelDomRef.current[part.id].dot = el
              }}
              r="3"
              fill={part.estimated ? '#f5b942' : '#e07622'}
              style={{ visibility: 'hidden' }}
            />
          </g>
        ))}
      </svg>

      {PARTS.map((part) => (
        <div
          key={part.id}
          data-label={part.id}
          ref={(el) => {
            if (!labelDomRef.current[part.id]) labelDomRef.current[part.id] = {}
            labelDomRef.current[part.id].el = el
          }}
          className="part-label absolute left-0 top-0 flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0d0f14]/90 px-2.5 py-1 text-[11px] font-semibold tracking-[0.01em] text-fg shadow-lg whitespace-nowrap opacity-0 transition-opacity duration-150 [&.is-visible]:opacity-100"
        >
          <span
            className={`h-1.5 w-1.5 rounded-full shrink-0 ${
              part.estimated ? 'bg-est' : 'bg-accent'
            }`}
          />
          <span>{part.label}</span>
          {part.estimated && (
            <span className="rounded bg-est/15 px-1.5 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.05em] text-est">
              ESTIMATED
            </span>
          )}
        </div>
      ))}
    </div>
  )
}

/**
 * Projects 3D part anchors to screen space and enforces collision-free left/right columns.
 */
export function LabelProjector({
  vehicleRefs,
  labelDomRef,
  explodeProgressRef,
  exploded,
  renderMode,
  driving,
}) {
  const { camera, size } = useThree()
  const wasVisible = useRef(false)
  const projVec = useRef(new THREE.Vector3())

  useFrame(() => {
    const showAll = !driving && explodeProgressRef.current > 0.3
    const showXray = !driving && !exploded && renderMode === 'xray'

    if (!showAll && !showXray && !wasVisible.current) return
    wasVisible.current = showAll || showXray

    const items = []

    const hideEntry = (dom) => {
      if (!dom) return
      if (dom.el) {
        dom.el.classList.remove('is-visible')
      }
      if (dom.line) dom.line.style.visibility = 'hidden'
      if (dom.dot) dom.dot.style.visibility = 'hidden'
    }

    for (const part of PARTS) {
      const dom = labelDomRef.current[part.id]
      const shouldShow = showAll || (showXray && part.internal)
      if (!shouldShow || !dom?.el) {
        hideEntry(dom)
        continue
      }

      const group = vehicleRefs.current.parts[part.id]
      if (!group) {
        hideEntry(dom)
        continue
      }

      if (part.id === 'wheels' && vehicleRefs.current.wheelMounts.fr) {
        projVec.current.set(-0.1, 0.15, 0)
        vehicleRefs.current.wheelMounts.fr.localToWorld(projVec.current)
      } else {
        projVec.current.set(part.anchor[0], part.anchor[1], part.anchor[2])
        group.localToWorld(projVec.current)
      }

      projVec.current.project(camera)
      if (projVec.current.z >= 1) {
        hideEntry(dom)
        continue
      }

      const sx = (projVec.current.x * 0.5 + 0.5) * size.width
      const sy = (-projVec.current.y * 0.5 + 0.5) * size.height

      const w = dom.el.offsetWidth || 130
      const h = dom.el.offsetHeight || 24
      items.push({ dom, sx, sy, ly: sy, w, h })
    }

    const portrait = size.width < 720 && size.height > size.width
    // Reserve the middle of a phone screen for the model. Split labels by
    // projected height, then fan each row outwards from its anchor.
    if (portrait) {
      items.sort((a, b) => a.sy - b.sy)
      const middle = Math.ceil(items.length / 2)
      for (const [row, upper] of [[items.slice(0, middle), true], [items.slice(middle), false]]) {
        row.sort((a, b) => a.sx - b.sx)
        row.forEach((item, i) => {
          const top = 14 + i * 27
          item.ly = upper ? top : size.height - top - 38
          item.isLeft = i < row.length / 2
        })
      }
    } else {
      items.sort((a, b) => a.sx - b.sx)
      items.forEach((item, i) => { item.isLeft = i < items.length / 2 })
    }

    const layoutColumn = (col) => {
      if (col.length === 0) return
      col.sort((a, b) => a.sy - b.sy)

      const topSafe = 12
      const bottomSafe = size.height - 40
      const gap = Math.max(4, Math.min(18, (bottomSafe - topSafe) / col.length - 32))

      for (let i = 0; i < col.length; i++) {
        const halfH = col[i].h * 0.5
        if (i === 0) {
          col[i].ly = Math.max(topSafe + halfH, col[i].sy)
        } else {
          const minCenter = col[i - 1].ly + col[i - 1].h * 0.5 + gap + halfH
          col[i].ly = Math.max(col[i].sy, minCenter)
        }
      }

      const last = col[col.length - 1]
      const overflow = last.ly + last.h * 0.5 - bottomSafe
      if (overflow > 0) {
        for (const item of col) {
          item.ly -= overflow
        }
        const first = col[0]
        const topUnderflow = topSafe + first.h * 0.5 - first.ly
        if (topUnderflow > 0) {
          for (const item of col) {
            item.ly += topUnderflow
          }
        }
      }
    }

    if (!portrait) {
      layoutColumn(items.filter(item => item.isLeft))
      layoutColumn(items.filter(item => !item.isLeft))
    }
    for (const item of items) {
      const { dom, sx, sy, ly, w, h, isLeft } = item
      const margin = Math.max(12, size.width * 0.025)
      const lx = isLeft ? margin : size.width - margin - w
      const topY = Math.round(ly - h * 0.5)

      dom.el.style.transform = `translate3d(${Math.round(lx)}px, ${topY}px, 0)`
      dom.el.classList.add('is-visible')

      const lineEndX = isLeft ? lx + w : lx
      if (dom.line) {
        dom.line.setAttribute('x1', sx.toFixed(1))
        dom.line.setAttribute('y1', sy.toFixed(1))
        dom.line.setAttribute('x2', lineEndX.toFixed(1))
        dom.line.setAttribute('y2', ly.toFixed(1))
        dom.line.style.visibility = 'visible'
      }
      if (dom.dot) {
        dom.dot.setAttribute('cx', sx.toFixed(1))
        dom.dot.setAttribute('cy', sy.toFixed(1))
        dom.dot.style.visibility = 'visible'
      }
    }
  })

  return null
}
