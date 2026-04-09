import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import ProductGrid from '../components/ProductGrid'
import { products } from '../data/products'

export default function Home() {
  const featured = products.filter(p => p.featured)

  return (
    <>
      <Hero />

      {/* Categories strip */}
      <section style={{
        background: 'var(--cream)', borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
      }}>
        <div style={{
          maxWidth: 1280, margin: '0 auto', padding: '0 32px',
          display: 'flex', overflowX: 'auto', gap: 0,
        }}>
          {[
            { emoji: '🧥', label: 'Outerwear' },
            { emoji: '🧶', label: 'Knitwear' },
            { emoji: '👗', label: 'Dresses' },
            { emoji: '👖', label: 'Bottoms' },
            { emoji: '👔', label: 'Tops' },
            { emoji: '👜', label: 'Accessories' },
          ].map(cat => (
            <Link to={`/shop?cat=${cat.label}`} key={cat.label} style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
              padding: '28px 32px', color: 'var(--charcoal)',
              borderRight: '1px solid var(--border)',
              whiteSpace: 'nowrap', transition: 'background 0.2s',
              minWidth: 120, textAlign: 'center',
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--warm-white)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <span style={{ fontSize: '1.5rem' }}>{cat.emoji}</span>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{cat.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <ProductGrid products={featured} title="Featured Pieces" />

      {/* Banner */}
      <section style={{
        background: 'var(--charcoal)', color: '#fff',
        padding: '80px 32px', textAlign: 'center',
      }}>
        <div style={{ maxWidth: 680, margin: '0 auto' }}>
          <span style={{ fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent-light)', display: 'block', marginBottom: 16 }}>Limited Time</span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 300, marginBottom: 20 }}>
            Up to 30% Off Select Styles
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.65)', marginBottom: 32, fontSize: '0.95rem', lineHeight: 1.8 }}>
            Shop our curated end-of-season edit and discover exceptional pieces at exceptional prices.
          </p>
          <Link to="/shop" style={{
            display: 'inline-block',
            background: 'var(--accent)', color: '#fff',
            padding: '14px 40px', fontSize: '0.85rem',
            fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase',
          }}>Shop the Sale</Link>
        </div>
      </section>

      <ProductGrid products={products.slice(4)} title="New Arrivals" />

      {/* Trust badges */}
      <section style={{ background: 'var(--cream)', padding: '48px 32px', borderTop: '1px solid var(--border)' }}>
        <div style={{
          maxWidth: 1280, margin: '0 auto',
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 32, textAlign: 'center',
        }}>
          {[
            ['🚚', 'Free Shipping', 'On orders over $150'],
            ['↩️', 'Free Returns', '30-day return policy'],
            ['🔒', 'Secure Payment', 'SSL encrypted checkout'],
            ['🌿', 'Sustainable', 'Ethical production'],
          ].map(([icon, title, sub]) => (
            <div key={title}>
              <div style={{ fontSize: '2rem', marginBottom: 10 }}>{icon}</div>
              <div style={{ fontWeight: 600, marginBottom: 4 }}>{title}</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>{sub}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}