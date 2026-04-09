import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { count, setIsOpen } = useCart()
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const { pathname }              = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [pathname])

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? 'rgba(250,248,244,0.96)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      transition: 'all 0.3s ease',
    }}>
      <nav style={{
        maxWidth: 1280, margin: '0 auto',
        padding: '0 32px',
        height: 68,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        {/* Logo */}
        <Link to="/" style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.6rem', fontWeight: 700,
          letterSpacing: '0.04em',
          color: 'var(--charcoal)',
        }}>
          SHOPCRAFT
        </Link>

        {/* Desktop Links */}
        <div style={{ display: 'flex', gap: 36, alignItems: 'center' }} className="desktop-nav">
          {[['/', 'Home'], ['/shop', 'Shop'], ['/shop?cat=Outerwear', 'Outerwear'], ['/shop?cat=Accessories', 'Accessories']].map(([href, label]) => (
            <Link key={href} to={href} style={{
              fontSize: '0.85rem', fontWeight: 500,
              letterSpacing: '0.08em', textTransform: 'uppercase',
              color: 'var(--charcoal)',
              opacity: pathname === href ? 1 : 0.65,
              borderBottom: pathname === href ? '1.5px solid var(--accent)' : '1.5px solid transparent',
              paddingBottom: 2,
              transition: 'all 0.2s',
            }}>{label}</Link>
          ))}
        </div>

        {/* Right Icons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <button onClick={() => setIsOpen(true)} style={{
            background: 'none', border: 'none',
            display: 'flex', alignItems: 'center', gap: 8,
            fontSize: '0.85rem', fontWeight: 500,
            letterSpacing: '0.06em', textTransform: 'uppercase',
            color: 'var(--charcoal)',
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            {count > 0 && (
              <span style={{
                background: 'var(--accent)', color: '#fff',
                borderRadius: '50%', width: 18, height: 18,
                fontSize: '0.7rem', fontWeight: 700,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{count}</span>
            )}
          </button>
          {/* Hamburger */}
          <button onClick={() => setMenuOpen(p => !p)} style={{
            background: 'none', border: 'none', display: 'none',
          }} className="hamburger">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen
                ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
                : <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>
              }
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          background: 'var(--warm-white)', borderTop: '1px solid var(--border)',
          padding: '20px 32px', display: 'flex', flexDirection: 'column', gap: 16,
          animation: 'fadeIn 0.2s ease',
        }}>
          {[['/', 'Home'], ['/shop', 'Shop'], ['/shop?cat=Outerwear', 'Outerwear'], ['/shop?cat=Accessories', 'Accessories']].map(([href, label]) => (
            <Link key={href} to={href} style={{
              fontSize: '1rem', fontWeight: 500, color: 'var(--charcoal)',
            }}>{label}</Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </header>
  )
}