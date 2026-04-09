import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--charcoal)', color: 'rgba(255,255,255,0.7)',
      padding: '64px 32px 32px',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 48, marginBottom: 48,
        }}>
          <div>
            <div style={{
              fontFamily: 'var(--font-display)', color: '#fff',
              fontSize: '1.6rem', fontWeight: 700, marginBottom: 16,
            }}>SHOPCRAFT</div>
            <p style={{ fontSize: '0.88rem', lineHeight: 1.8 }}>
              Thoughtfully crafted clothing and accessories for the modern wardrobe.
            </p>
          </div>
          {[
            { title: 'Shop', links: ['New Arrivals', 'Outerwear', 'Knitwear', 'Accessories', 'Sale'] },
            { title: 'Help', links: ['Sizing Guide', 'Shipping', 'Returns', 'Track Order', 'Contact'] },
            { title: 'Company', links: ['About Us', 'Sustainability', 'Careers', 'Press', 'Stockists'] },
          ].map(col => (
            <div key={col.title}>
              <h4 style={{ color: '#fff', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 16 }}>{col.title}</h4>
              {col.links.map(l => (
                <div key={l} style={{ marginBottom: 10 }}>
                  <Link to="/shop" style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.6)', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.target.style.color = 'var(--accent-light)'}
                    onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}
                  >{l}</Link>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontSize: '0.8rem' }}>© 2026 ShopCraft. All rights reserved.</p>
          <p style={{ fontSize: '0.8rem' }}>Designed with care · Free returns · Secure checkout</p>
        </div>
      </div>
    </footer>
  )
}