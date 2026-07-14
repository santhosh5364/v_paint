import type { ReactNode } from 'react'
import { SiteHeader } from './SiteHeader'
import { SiteFooter } from './SiteFooter'
import { WhatsAppFloat } from './WhatsAppFloat'
import './Layout.css'

type LayoutProps = {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="layout">
      <SiteHeader />
      <main className="layout__main">{children}</main>
      <SiteFooter />
      <WhatsAppFloat />
    </div>
  )
}
