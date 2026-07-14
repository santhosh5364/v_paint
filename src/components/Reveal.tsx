import type { ElementType, ReactNode, RefObject } from 'react'
import { useReveal } from '../hooks/useReveal'

type RevealProps = {
  children: ReactNode
  className?: string
  delayClassName?: string
  as?: 'div' | 'section' | 'article' | 'li'
  id?: string
}

export function Reveal({
  children,
  className = '',
  delayClassName = '',
  as = 'div',
  id,
}: RevealProps) {
  const elementRef = useReveal<HTMLElement>()
  const combinedClassName = ['reveal', delayClassName, className].filter(Boolean).join(' ')
  const Tag = as as ElementType

  return (
    <Tag
      ref={elementRef as RefObject<HTMLDivElement>}
      id={id}
      className={combinedClassName}
    >
      {children}
    </Tag>
  )
}
