import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import Badge from './Badge'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const [hovered, setHovered] = useState(false)
  const [added, setAdded]     = useState(false)

  const handleQuickAdd = (e) => {
    e.preventDefault()
    addItem(product, product.sizes[0], product.colors[0])
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <Link to={`/product/${product.id}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'block', position: 'relative',
        textDecoration: 'none', color: 'inherit',
      }}
    >
      {/* Image */}
      <div style={{
        position: 'relative', overflow: 'hidden',
        aspectRatio: '3/4', background: 'var(--cream)',
      }}>
        <Badge label={product.badge} />
        <img src={product.image} alt={product.name}
          style={{
            width: '100%', height: '100%', objectFit: 'cover',
            transition: 'transform 0.6s ease',
            transform: hovered ? 'scale(1.06)' : 'scale(1)',
          }} />
        {/* Quick add overlay */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          background: 'rgba(26,26,24,0.88)',
          padding: '14px 0',
          transform: hovered ? 'translateY(0)' : 'translateY(100%)',
          transition: 'transform 0.3s ease',
          textAlign: 'center',
        }}>
          <button onClick={handleQuickAdd} style={{
            background: 'none', border: 'none',
            color: added ? 'var(--accent-light)' : '#fff',
            fontSize: '0.78rem', fontWeight: 600,
            letterSpacing: '0.12em', textTransform: 'uppercase',
          }}>
            {added ? '✓ Added to Cart' : '+ Quick Add'}
          </button>
        </div>
      </div>

      {/* Info */}
      <div style={{ padding: '14px 4px 4px' }}>
        <div style={{ fontSize: '0.7rem', color: 'var(--muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>
          {product.category}
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 400, marginBottom: 6, color: 'var(--charcoal)' }}>
          {product.name}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--charcoal)' }}>
            ${product.price}
          </span>
          {product.originalPrice && (
            <span style={{ fontSize: '0.85rem', color: 'var(--muted)', textDecoration: 'line-through' }}>
              ${product.originalPrice}
            </span>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 6 }}>
          <span style={{ color: 'var(--accent)', fontSize: '0.8rem' }}>{'★'.repeat(Math.round(product.rating))}</span>
          <span style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>({product.reviews})</span>
        </div>
      </div>
    </Link>
  )
}