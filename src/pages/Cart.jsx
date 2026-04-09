import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { items, removeItem, updateQty, total, clearCart } = useCart()

  return (
    <div style={{ paddingTop: 68, minHeight: '80vh' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 32px' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 300, marginBottom: 40 }}>
          Shopping Bag
        </h1>

        {items.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <div style={{ fontSize: '4rem', marginBottom: 20 }}>🛍️</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, marginBottom: 12 }}>Your bag is empty</h2>
            <p style={{ color: 'var(--muted)', marginBottom: 32 }}>Discover our latest collection</p>
            <Link to="/shop" style={{
              background: 'var(--charcoal)', color: '#fff',
              padding: '14px 40px', fontSize: '0.85rem',
              fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase',
            }}>Shop Now</Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 48 }}>
            {/* Items */}
            <div>
              {items.map(item => (
                <div key={item.key} style={{
                  display: 'grid', gridTemplateColumns: '100px 1fr auto',
                  gap: 20, padding: '24px 0',
                  borderBottom: '1px solid var(--border)',
                  alignItems: 'start',
                }}>
                  <img src={item.image} alt={item.name}
                    style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', borderRadius: 2 }} />
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: 6 }}>{item.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--muted)', marginBottom: 16 }}>
                      {item.color} · {item.size}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border)', width: 'fit-content' }}>
                      <button onClick={() => updateQty(item.key, -1)} style={{ background: 'none', border: 'none', padding: '6px 14px', fontSize: '1.1rem', cursor: 'pointer' }}>−</button>
                      <span style={{ padding: '6px 12px', fontSize: '0.9rem', minWidth: 32, textAlign: 'center' }}>{item.qty}</span>
                      <button onClick={() => updateQty(item.key, 1)}  style={{ background: 'none', border: 'none', padding: '6px 14px', fontSize: '1.1rem', cursor: 'pointer' }}>+</button>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 600, marginBottom: 12 }}>${(item.price * item.qty).toFixed(2)}</div>
                    <button onClick={() => removeItem(item.key)} style={{
                      background: 'none', border: 'none',
                      fontSize: '0.78rem', color: 'var(--muted)',
                      textDecoration: 'underline', cursor: 'pointer',
                    }}>Remove</button>
                  </div>
                </div>
              ))}

              <button onClick={clearCart} style={{
                marginTop: 20, background: 'none', border: 'none',
                fontSize: '0.8rem', color: 'var(--muted)', textDecoration: 'underline', cursor: 'pointer',
              }}>Clear cart</button>
            </div>

            {/* Summary */}
            <div>
              <div style={{
                background: 'var(--cream)', padding: '28px',
                border: '1px solid var(--border)', position: 'sticky', top: 88,
              }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 400, marginBottom: 24 }}>Order Summary</h3>

                {[['Subtotal', `$${total.toFixed(2)}`], ['Shipping', total > 150 ? 'Free' : '$12.00'], ['Estimated Tax', `$${(total * 0.08).toFixed(2)}`]].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14, fontSize: '0.9rem' }}>
                    <span style={{ color: 'var(--muted)' }}>{k}</span>
                    <span style={{ fontWeight: 500 }}>{v}</span>
                  </div>
                ))}

                <div style={{ borderTop: '1px solid var(--border)', paddingTop: 16, marginTop: 8, display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
                  <span style={{ fontWeight: 600 }}>Total</span>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 600 }}>
                    ${(total + (total > 150 ? 0 : 12) + total * 0.08).toFixed(2)}
                  </span>
                </div>

                {/* Coupon */}
                <div style={{ display: 'flex', gap: 0, marginBottom: 20 }}>
                  <input placeholder="Coupon code" style={{
                    flex: 1, border: '1.5px solid var(--border)', padding: '10px 12px',
                    fontSize: '0.83rem', outline: 'none', fontFamily: 'var(--font-body)',
                    background: '#fff',
                  }} />
                  <button style={{
                    background: 'var(--charcoal)', color: '#fff',
                    border: 'none', padding: '10px 16px',
                    fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.08em',
                    cursor: 'pointer',
                  }}>Apply</button>
                </div>

                <button style={{
                  width: '100%', padding: '16px',
                  background: 'var(--charcoal)', color: '#fff', border: 'none',
                  fontSize: '0.88rem', fontWeight: 600,
                  letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer',
                  marginBottom: 10, transition: 'background 0.2s',
                }}
                  onMouseEnter={e => e.target.style.background = 'var(--accent)'}
                  onMouseLeave={e => e.target.style.background = 'var(--charcoal)'}
                >Proceed to Checkout</button>

                <div style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--muted)' }}>
                  🔒 Secure, encrypted checkout
                </div>

                {total <= 150 && (
                  <div style={{
                    marginTop: 16, padding: '10px 14px',
                    background: 'rgba(200,149,108,0.1)',
                    border: '1px solid var(--accent-light)',
                    fontSize: '0.8rem', color: 'var(--accent-dark)',
                    textAlign: 'center',
                  }}>
                    Add ${(150 - total).toFixed(2)} more for free shipping!
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 900px) {
          div[style*="grid-template-columns: 1fr 360px"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  )
}