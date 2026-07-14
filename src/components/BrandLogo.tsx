type BrandLogoProps = {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'header'
}

const LOGO_SRC = {
  default: '/images/logo.png',
  header: '/images/logo-header.png',
} as const

export function BrandLogo({
  className = '',
  size = 'md',
  variant = 'default',
}: BrandLogoProps) {
  const combinedClassName = ['brand-logo', `brand-logo--${size}`, className]
    .filter(Boolean)
    .join(' ')

  return (
    <img
      className={combinedClassName}
      src={LOGO_SRC[variant]}
      alt="Vetri Group of Painting and Design"
      width={512}
      height={512}
    />
  )
}
