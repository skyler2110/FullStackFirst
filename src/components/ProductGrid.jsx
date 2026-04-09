import ProductCard from './ProductCard'

export default function ProductGrid({ products, title }) {
  return (
    <section style={{ maxWidth: 1280, margin: '0 auto', padding: '80px 32px' }}>
      {title && (
        <div style={{ marginBottom: 48, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300,
            color: 'var(--charcoal)',
          }}>{title}</h2>
          <span style={{ width: 80, height: 1, background: 'var(--accent)', marginBottom: 8, display: 'block' }} />
        </div>
      )}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
        gap: 28,
      }}>
        {products.map((p, i) => (
          <div key={p.id} style={{ animation: `fadeUp 0.5s ${i * 0.07}s ease both` }}>
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  )
}