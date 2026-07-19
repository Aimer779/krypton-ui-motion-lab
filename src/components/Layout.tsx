import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { useLocation } from 'react-router'
import Navbar from '@/components/Navbar'
import MenuDrawer from '@/components/MenuDrawer'
import CustomCursor from '@/components/CustomCursor'
import CursorCat from '@/components/CursorCat'
import { UIProvider } from '@/context/UIContext'
import { createLenis, destroyLenis } from '@/lib/lenis'

/**
 * Shared chrome for every page. Children pattern: wraps <Routes> in App.tsx.
 *
 * Navbar positioning contract: the TopBar is an overlay (fixed top z-50), so
 * Layout owns the offset — the content slot gets top padding matching the nav
 * height. The home page is full-viewport and opts out inside the page itself.
 *
 * Lenis smooth scrolling runs on sub-pages only (home is non-scrolling).
 */
export default function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()

  useEffect(() => {
    if (pathname === '/') {
      destroyLenis()
      document.documentElement.style.overflow = 'hidden'
      document.body.style.overflow = 'hidden'
      return () => {
        document.documentElement.style.overflow = ''
        document.body.style.overflow = ''
      }
    }
    createLenis()
    return () => destroyLenis()
  }, [pathname])

  return (
    <UIProvider>
      <CustomCursor />
      <CursorCat />
      <Navbar />
      <MenuDrawer />
      <main className="pt-16">{children}</main>
    </UIProvider>
  )
}
