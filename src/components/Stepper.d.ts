import type { CSSProperties, ReactNode } from 'react'

export interface StepProps {
  title?: string
  children: ReactNode
}

export function Step(props: StepProps): JSX.Element

export interface StepperProps {
  children: ReactNode
  step?: number
  initialStep?: number
  onStepChange?: (step: number) => void
  onFinalStepCompleted?: () => void
  indicator?: 'numbers' | 'dots' | 'bars'
  orientation?: 'horizontal' | 'vertical'
  transition?: 'slide' | 'fade' | 'none'
  linear?: boolean
  disableStepIndicators?: boolean
  renderStepIndicator?: (args: {
    step: number
    currentStep: number
    onStepClick: (step: number) => void
  }) => ReactNode
  showFooter?: boolean
  backButtonText?: string
  nextButtonText?: string
  completeButtonText?: string
  backButtonProps?: Record<string, unknown>
  nextButtonProps?: Record<string, unknown>
  completedContent?: ReactNode
  theme?: 'dark' | 'light'
  accentColor?: string
  frame?: boolean
  radius?: number
  width?: number | string
  className?: string
  stepCircleContainerClassName?: string
  stepContainerClassName?: string
  contentClassName?: string
  footerClassName?: string
  style?: CSSProperties
}

export default function Stepper(props: StepperProps): JSX.Element

