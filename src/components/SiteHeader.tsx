import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { BrandLogo } from './BrandLogo'
import './BrandLogo.css'
import './SiteHeader.css'

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/services', label: 'Services', end: false },
  { to: '/gallery', label: 'Ideas', end: false },
  { to: '/contact', label: 'Estimate', end: false },
] as const

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 24)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  useEffect(() => {
    setIsMenuOpen(false)
  }, [location.pathname])

  function handleToggleMenu() {
    setIsMenuOpen((previous) => !previous)
  }

  function handleCloseMenu() {
    setIsMenuOpen(false)
  }

  const headerClassName = [
    'site-header',
    isScrolled ? 'site-header--scrolled' : '',
    isMenuOpen ? 'site-header--open' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <header className={headerClassName}>
      <div className="site-header__inner">
        <NavLink to="/" className="site-header__brand" onClick={handleCloseMenu}>
          <BrandLogo size="sm" variant="header" />
          <span className="visually-hidden">Vetri Group of Painting</span>
        </NavLink>

        <button
          type="button"
          className="site-header__toggle"
          aria-expanded={isMenuOpen}
          aria-controls="primary-nav"
          onClick={handleToggleMenu}
        >
          <span className="site-header__toggle-line" />
          <span className="site-header__toggle-line" />
          <span className="visually-hidden">Menu</span>
        </button>

        <nav id="primary-nav" className="site-header__nav" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={getNavClassName}
              onClick={handleCloseMenu}
            >
              {item.label}
            </NavLink>
          ))}
          <NavLink to="/contact" className="site-header__cta" onClick={handleCloseMenu}>
            Get Estimate
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

function getNavClassName({ isActive }: { isActive: boolean }) {
  return isActive ? 'site-header__link is-active' : 'site-header__link'
}
