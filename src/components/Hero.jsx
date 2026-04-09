import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, var(--cream) 0%, #ede5d8 50%, var(--warm-white) 100%)',
      display: 'flex', alignItems: 'center',
      padding: '100px 32px 60px',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Decorative circles */}
      <div style={{
        position: 'absolute', top: '-10%', right: '-5%',
        width: 600, height: 600, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(200,149,108,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '5%', left: '-8%',
        width: 400, height: 400, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(200,149,108,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1280, margin: '0 auto', width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
        {/* Left */}
        <div style={{ animation: 'fadeUp 0.8s ease both' }}>
          <span style={{
            fontSize: '0.75rem', fontWeight: 600,
            letterSpacing: '0.2em', textTransform: 'uppercase',
            color: 'var(--accent)', display: 'block', marginBottom: 20,
          }}>New Collection — 2026</span>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(3rem, 6vw, 5.5rem)',
            fontWeight: 300, lineHeight: 1.05,
            color: 'var(--charcoal)', marginBottom: 24,
          }}>
            Dressed for<br />
            <em style={{ fontStyle: 'italic', color: 'var(--accent)' }}>Every Moment</em>
          </h1>
          <p style={{
            fontSize: '1rem', color: 'var(--muted)',
            lineHeight: 1.8, maxWidth: 420, marginBottom: 40,
          }}>
            Discover timeless pieces crafted with intention — where quality meets understated elegance. Wardrobe staples that outlast trends.
          </p>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <Link to="/shop" style={{
              background: 'var(--charcoal)', color: '#fff',
              padding: '14px 36px', fontSize: '0.85rem',
              fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase',
              border: 'none', transition: 'background 0.25s',
              display: 'inline-block',
            }}
              onMouseEnter={e => e.target.style.background = 'var(--accent)'}
              onMouseLeave={e => e.target.style.background = 'var(--charcoal)'}
            >
              Shop Collection
            </Link>
            <Link to="/shop?cat=Sale" style={{
              background: 'transparent', color: 'var(--charcoal)',
              padding: '14px 36px', fontSize: '0.85rem',
              fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase',
              border: '1.5px solid var(--charcoal)',
              display: 'inline-block', transition: 'all 0.25s',
            }}
              onMouseEnter={e => { e.target.style.background = 'var(--charcoal)'; e.target.style.color = '#fff' }}
              onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.color = 'var(--charcoal)' }}
            >
              View Sale
            </Link>
          </div>
          {/* Stats */}
          <div style={{ display: 'flex', gap: 40, marginTop: 60 }}>
            {[['500+', 'Products'], ['4.9★', 'Avg Rating'], ['Free', 'Returns']].map(([n, l]) => (
              <div key={l}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 600, color: 'var(--charcoal)' }}>{n}</div>
                <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--muted)' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Image mosaic */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, animation: 'fadeUp 0.8s 0.2s ease both' }}>
          <img src="https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400&q=80"
            alt="hero" style={{ width: '100%', height: 340, objectFit: 'cover', borderRadius: 2 }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 32 }}>
            <img src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&q=80"
              alt="hero" style={{ width: '100%', height: 160, objectFit: 'cover', borderRadius: 2 }} />
            <img src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80"
              alt="hero" style={{ width: '100%', height: 160, objectFit: 'cover', borderRadius: 2 }} />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          section > div { grid-template-columns: 1fr !important; }
          section > div > div:last-child { display: none !important; }
        }
      `}</style>
    </section>
  )
}