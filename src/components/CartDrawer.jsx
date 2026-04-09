import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom'

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, removeItem, updateQty, total } = useCart()

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div onClick={() => setIsOpen(false)} style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)',
        zIndex: 200, animation: 'fadeIn 0.25s ease',
      }} />

      {/* Drawer */}
      <aside style={{
        position: 'fixed', top: 0, right: 0, bottom: 0,
        width: 'min(420px, 100vw)',
        background: 'var(--warm-white)',
        zIndex: 201, display: 'flex', flexDirection: 'column',
        animation: 'slideInRight 0.3s ease',
        boxShadow: '-4px 0 40px rgba(0,0,0,0.12)',
      }}>
        {/* Header */}
        <div style={{
          padding: '24px 28px', borderBottom: '1px solid var(--border)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 400 }}>
            Shopping Bag <span style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>({items.reduce((a,i) => a+i.qty, 0)})</span>
          </h2>
          <button onClick={() => setIsOpen(false)} style={{ background: 'none', border: 'none', fontSize: '1.4rem', color: 'var(--muted)' }}>✕</button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 28px' }}>
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--muted)', paddingTop: 60 }}>
              <div style={{ fontSize: '3rem', marginBottom: 16 }}>🛍️</div>
              <p>Your bag is empty</p>
              <button onClick={() => setIsOpen(false)} style={{
                marginTop: 20, background: 'var(--charcoal)', color: '#fff',
                border: 'none', padding: '12px 28px', fontSize: '0.8rem',
                fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase',
              }}>Continue Shopping</button>
            </div>
          ) : items.map(item => (
            <div key={item.key} style={{
              display: 'flex', gap: 16, paddingBottom: 20, marginBottom: 20,
              borderBottom: '1px solid var(--border)',
            }}>
              <img src={item.image} alt={item.name} style={{ width: 80, height: 100, objectFit: 'cover', borderRadius: 2 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', marginBottom: 4 }}>{item.name}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: 8 }}>
                  {item.color} · {item.size}
                </div>
                <div style={{ fontWeight: 600, marginBottom: 12 }}>${(item.price * item.qty).toFixed(2)}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border)' }}>
                    <button onClick={() => updateQty(item.key, -1)} style={{ background: 'none', border: 'none', padding: '4px 10px', fontSize: '1rem' }}>−</button>
                    <span style={{ padding: '4px 8px', fontSize: '0.85rem', minWidth: 28, textAlign: 'center' }}>{item.qty}</span>
                    <button onClick={() => updateQty(item.key, 1)}  style={{ background: 'none', border: 'none', padding: '4px 10px', fontSize: '1rem' }}>+</button>
                  </div>
                  <button onClick={() => removeItem(item.key)} style={{ background: 'none', border: 'none', fontSize: '0.75rem', color: 'var(--muted)', textDecoration: 'underline' }}>Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div style={{ padding: '20px 28px', borderTop: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
              <span style={{ fontWeight: 500 }}>Subtotal</span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 600 }}>${total.toFixed(2)}</span>
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: 16 }}>Shipping & taxes calculated at checkout</p>
            <Link to="/cart" onClick={() => setIsOpen(false)} style={{
              display: 'block', textAlign: 'center',
              background: 'var(--charcoal)', color: '#fff',
              padding: '15px', fontSize: '0.85rem',
              fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase',
              marginBottom: 10,
            }}>View Cart & Checkout</Link>
          </div>
        )}
      </aside>
    </>
  )
}