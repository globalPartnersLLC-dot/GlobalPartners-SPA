import type { ComponentPropsWithoutRef, FC, CSSProperties } from 'react'

export interface WebThreadsProps {
  colors?: string[]
  coreColor?: string
  backgroundColor?: string
  lightMode?: boolean
  threadCount?: number
  speed?: number
  frequency?: number
  spread?: number
  taper?: number
  position?: number
  pinch?: number
  nodes?: number
  angle?: number
  glow?: number
  falloff?: number
  thickness?: number
  brightness?: number
  opacity?: number
  depth?: number
  pulses?: number
  mirror?: boolean
  shimmer?: boolean
  fade?: number
  grain?: number
  intro?: boolean
  mouseInteraction?: boolean
  mouseStrength?: number
  className?: string
  style?: CSSProperties
}

declare const WebThreads: FC<WebThreadsProps>
export default WebThreads

