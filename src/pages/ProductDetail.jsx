import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'

export default function ProductDetail() {
  const { id }              = useParams()
  const product             = products.find(p => p.id === Number(id))
  const { addItem }         = useCart()
  const [size, setSize]     = useState('')
  const [color, setColor]   = useState('')
  const [added, setAdded]   = useState(false)
  const [imgIdx, setImgIdx] = useState(0)
  const [error, setError]   = useState('')

  if (!product) return (
    <div style={{ paddingTop: 120, textAlign: 'center' }}>
      <h2>Product not found</h2>
      <Link to="/shop">Back to Shop</Link>
    </div>
  )

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0,4)

  const handleAdd = () => {
    if (!size) { setError('Please select a size'); return }
    if (!color) { setError('Please select a colour'); return }
    setError('')
    addItem(product, size, color)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div style={{ paddingTop: 68 }}>
      {/* Breadcrumb */}
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '20px 32px' }}>
        <div style={{ fontSize: '0.78rem', color: 'var(--muted)', display: 'flex', gap: 8, alignItems: 'center' }}>
          <Link to="/" style={{ color: 'var(--muted)' }}>Home</Link> /
          <Link to="/shop" style={{ color: 'var(--muted)' }}>Shop</Link> /
          <span style={{ color: 'var(--charcoal)' }}>{product.name}</span>
        </div>
      </div>

      {/* Main content */}
      <div style={{
        maxWidth: 1280, margin: '0 auto', padding: '20px 32px 80px',
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64,
      }}>
        {/* Images */}
        <div>
          <div style={{ aspectRatio: '3/4', background: 'var(--cream)', overflow: 'hidden', marginBottom: 12 }}>
            <img src={product.images[imgIdx]} alt={product.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'opacity 0.3s' }} />
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            {product.images.map((img, i) => (
              <button key={i} onClick={() => setImgIdx(i)} style={{
                width: 72, height: 90, padding: 0, border: i === imgIdx ? '2px solid var(--charcoal)' : '2px solid transparent',
                overflow: 'hidden', cursor: 'pointer', background: 'none',
              }}>
                <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div style={{ paddingTop: 16 }}>
          <div style={{ fontSize: '0.72rem', color: 'var(--muted)', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 10 }}>
            {product.category}
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.8rem', fontWeight: 300, marginBottom: 16, lineHeight: 1.1 }}>
            {product.name}
          </h1>

          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
            <span style={{ color: 'var(--accent)', fontSize: '1rem' }}>{'★'.repeat(Math.round(product.rating))}</span>
            <span style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>{product.rating} ({product.reviews} reviews)</span>
          </div>

          {/* Price */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 28 }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 600, color: 'var(--charcoal)' }}>
              ${product.price}
            </span>
            {product.originalPrice && (
              <span style={{ fontSize: '1.1rem', color: 'var(--muted)', textDecoration: 'line-through' }}>
                ${product.originalPrice}
              </span>
            )}
            {product.originalPrice && (
              <span style={{ background: 'var(--accent)', color: '#fff', fontSize: '0.72rem', fontWeight: 700, padding: '3px 10px', letterSpacing: '0.1em' }}>
                SALE
              </span>
            )}
          </div>

          <p style={{ color: 'var(--muted)', lineHeight: 1.85, fontSize: '0.92rem', marginBottom: 32 }}>
            {product.description}
          </p>

          {/* Color */}
          <div style={{ marginBottom: 24 }}>
            <label style={{ fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', display: 'block', marginBottom: 12 }}>
              Colour {color && <span style={{ fontWeight: 400, textTransform: 'none', color: 'var(--muted)' }}>— {color}</span>}
            </label>
            <div style={{ display: 'flex', gap: 8 }}>
              {product.colors.map(c => (
                <button key={c} onClick={() => setColor(c)} style={{
                  padding: '7px 16px', fontSize: '0.8rem',
                  border: '1.5px solid',
                  borderColor: color === c ? 'var(--charcoal)' : 'var(--border)',
                  background: color === c ? 'var(--charcoal)' : 'transparent',
                  color: color === c ? '#fff' : 'var(--charcoal)',
                  cursor: 'pointer', transition: 'all 0.15s',
                }}>{c}</button>
              ))}
            </div>
          </div>

          {/* Size */}
          <div style={{ marginBottom: 32 }}>
            <label style={{ fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', display: 'block', marginBottom: 12 }}>
              Size {size && <span style={{ fontWeight: 400, textTransform: 'none', color: 'var(--muted)' }}>— {size}</span>}
            </label>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {product.sizes.map(s => (
                <button key={s} onClick={() => setSize(s)} style={{
                  width: 48, height: 48, fontSize: '0.82rem', fontWeight: 500,
                  border: '1.5px solid',
                  borderColor: size === s ? 'var(--charcoal)' : 'var(--border)',
                  background: size === s ? 'var(--charcoal)' : 'transparent',
                  color: size === s ? '#fff' : 'var(--charcoal)',
                  cursor: 'pointer', transition: 'all 0.15s',
                }}>{s}</button>
              ))}
            </div>
          </div>

          {error && <p style={{ color: '#c0392b', fontSize: '0.82rem', marginBottom: 12 }}>{error}</p>}

          <button onClick={handleAdd} style={{
            width: '100%', padding: '16px',
            background: added ? 'var(--accent)' : 'var(--charcoal)',
            color: '#fff', border: 'none',
            fontSize: '0.88rem', fontWeight: 600,
            letterSpacing: '0.12em', textTransform: 'uppercase',
            transition: 'background 0.3s', cursor: 'pointer',
            marginBottom: 12,
          }}>
            {added ? '✓ Added to Bag' : 'Add to Bag'}
          </button>

          {/* Features */}
          <div style={{ marginTop: 36, paddingTop: 28, borderTop: '1px solid var(--border)' }}>
            {[['📦', 'Free shipping on orders over $150'], ['↩️', 'Free 30-day returns'], ['🌿', 'Sustainably sourced materials']].map(([icon, text]) => (
              <div key={text} style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 12 }}>
                <span style={{ fontSize: '1rem' }}>{icon}</span>
                <span style={{ fontSize: '0.83rem', color: 'var(--muted)' }}>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div style={{ background: 'var(--cream)', padding: '60px 32px', borderTop: '1px solid var(--border)' }}>
          <div style={{ maxWidth: 1280, margin: '0 auto' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 300, marginBottom: 36 }}>You May Also Like</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 24 }}>
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </div>
  )
}