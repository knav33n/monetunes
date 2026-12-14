import { MotionConfig, motion, useReducedMotion } from 'framer-motion'
import { useId } from 'react'
import { LogoMark } from '@/components/LogoMark'
import { cx } from '@/utils/cx'
import {
  CENTER,
  DEFAULT_NODES,
  HUB_SIZE,
  IDLE_BORDER,
  NODE_SIZE,
  PULSE_DURATION,
  PULSE_PERIOD,
  PULSE_START,
  VIEWBOX,
} from './constants'
import type { NetworkDiagramProps } from './types'
import { boxAround, stagger } from './utils'

export function NetworkDiagram({ nodes = DEFAULT_NODES, className }: NetworkDiagramProps) {
  const reduce = useReducedMotion()
  const captionId = useId()

  return (
    <MotionConfig reducedMotion="user">
      <figure
        aria-labelledby={captionId}
        className={cx('@container relative mx-auto w-full max-w-[580px]', className)}
        style={{ aspectRatio: `${VIEWBOX.width} / ${VIEWBOX.height}` }}
      >
        <figcaption id={captionId} className="sr-only">
          Monetunes connects to {nodes.map((n) => n.label).join(', ')}.
        </figcaption>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 size-[55%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/15 blur-3xl"
        />

        <svg
          viewBox={`0 0 ${VIEWBOX.width} ${VIEWBOX.height}`}
          className="absolute inset-0 size-full overflow-visible"
          aria-hidden="true"
        >
          {nodes.map((n, i) => (
            <g key={n.id} data-testid="connector">
              <motion.line
                x1={n.x}
                y1={n.y}
                x2={CENTER.x}
                y2={CENTER.y}
                stroke="rgba(255,255,255,0.16)"
                strokeWidth={1.2}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 + i * 0.08, ease: 'easeOut' }}
              />
              {!reduce && (
                <motion.line
                  data-testid="pulse"
                  x1={n.x}
                  y1={n.y}
                  x2={CENTER.x}
                  y2={CENTER.y}
                  pathLength={1}
                  stroke="#ff2d52"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeDasharray="0.22 1.5"
                  style={{ filter: 'drop-shadow(0 0 3px rgba(255,45,82,0.9))' }}
                  initial={{ strokeDashoffset: 0.22, opacity: 0 }}
                  animate={{ strokeDashoffset: -1, opacity: 1 }}
                  transition={{
                    strokeDashoffset: {
                      duration: PULSE_DURATION,
                      ease: 'easeInOut',
                      repeat: Infinity,
                      repeatDelay: PULSE_PERIOD - PULSE_DURATION,
                      delay: PULSE_START + stagger(i),
                    },
                    opacity: { delay: PULSE_START, duration: 0.2 },
                  }}
                />
              )}
            </g>
          ))}
        </svg>

        <ul className="absolute inset-0" aria-label="Collection societies">
          {nodes.map((n, i) => (
            <motion.li
              key={n.id}
              className="absolute"
              style={boxAround(n, NODE_SIZE)}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.35 + i * 0.07 }}
            >
              <motion.span
                title={n.label}
                whileHover={{ scale: 1.06 }}
                className="grid size-full place-items-center rounded-full border bg-[#141416] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                initial={{ borderColor: IDLE_BORDER }}
                animate={
                  reduce
                    ? undefined
                    : {
                        borderColor: [IDLE_BORDER, 'rgba(216,25,59,0.55)', IDLE_BORDER],
                        boxShadow: ['0 0 0 rgba(216,25,59,0)', '0 0 18px rgba(216,25,59,0.25)', '0 0 0 rgba(216,25,59,0)'],
                      }
                }
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  repeatDelay: PULSE_PERIOD - 1,
                  delay: PULSE_START - 0.2 + stagger(i),
                }}
              >
                <span className="sr-only">{n.label}</span>
                <span aria-hidden="true">{n.mark}</span>
              </motion.span>
            </motion.li>
          ))}
        </ul>

        <motion.div
          aria-hidden="true"
          className="absolute"
          style={boxAround(CENTER, HUB_SIZE)}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 180, damping: 16, delay: 0.2 }}
        >
          <motion.div
            className="grid size-full place-items-center rounded-[12%] border border-brand/40 bg-ink"
            animate={
              reduce
                ? undefined
                : { boxShadow: ['0 0 0px rgba(216,25,59,0.25)', '0 0 36px rgba(216,25,59,0.45)', '0 0 0px rgba(216,25,59,0.25)'] }
            }
            transition={{ duration: PULSE_PERIOD, repeat: Infinity, ease: 'easeInOut', delay: PULSE_START }}
          >
            <div className="grid size-[85%] place-items-center rounded-[9%] bg-brand shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
              <LogoMark white className="size-1/2" />
            </div>
          </motion.div>
        </motion.div>
      </figure>
    </MotionConfig>
  )
}
