import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { products, categories } from '../data/products'

const sortOptions = ['Featured', 'Price: Low to High', 'Price: High to Low', 'Top Rated']

export default function Shop() {
  const [searchParams]            = useSearchParams()
  const initialCat                = searchParams.get('cat') || 'All'
  const [activeCategory, setCat]  = useState(initialCat)
  const [sortBy, setSort]         = useState('Featured')
  const [search, setSearch]       = useState('')

  const filtered = useMemo(() => {
    let list = [...products]
    if (activeCategory !== 'All') list = list.filter(p => p.category === activeCategory || p.badge === activeCategory)
    if (search) list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    if (sortBy === 'Price: Low to High')  list.sort((a,b) => a.price - b.price)
    if (sortBy === 'Price: High to Low')  list.sort((a,b) => b.price - a.price)
    if (sortBy === 'Top Rated')           list.sort((a,b) => b.rating - a.rating)
    return list
  }, [activeCategory, sortBy, search])

  return (
    <div style={{ paddingTop: 68 }}>
      {/* Page header */}
      <div style={{
        background: 'var(--cream)', padding: '48px 32px 40px',
        borderBottom: '1px solid var(--border)',
        textAlign: 'center',
      }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 300, marginBottom: 8 }}>
          {activeCategory === 'All' ? 'All Products' : activeCategory}
        </h1>
        <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>{filtered.length} pieces</p>
      </div>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 32px' }}>
        {/* Filters bar */}
        <div style={{
          display: 'flex', gap: 16, flexWrap: 'wrap',
          alignItems: 'center', justifyContent: 'space-between',
          marginBottom: 40,
        }}>
          {/* Category pills */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {categories.map(cat => (
              <button key={cat} onClick={() => setCat(cat)} style={{
                padding: '7px 18px', fontSize: '0.78rem',
                fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase',
                border: '1.5px solid',
                borderColor: activeCategory === cat ? 'var(--charcoal)' : 'var(--border)',
                background: activeCategory === cat ? 'var(--charcoal)' : 'transparent',
                color: activeCategory === cat ? '#fff' : 'var(--muted)',
                cursor: 'pointer', transition: 'all 0.2s',
              }}>{cat}</button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            {/* Search */}
            <input
              placeholder="Search…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{
                border: '1.5px solid var(--border)', background: 'transparent',
                padding: '8px 14px', fontSize: '0.85rem', color: 'var(--charcoal)',
                outline: 'none', fontFamily: 'var(--font-body)', width: 160,
              }}
            />
            {/* Sort */}
            <select value={sortBy} onChange={e => setSort(e.target.value)} style={{
              border: '1.5px solid var(--border)', background: 'transparent',
              padding: '8px 14px', fontSize: '0.82rem', color: 'var(--charcoal)',
              outline: 'none', fontFamily: 'var(--font-body)',
            }}>
              {sortOptions.map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--muted)' }}>
            <div style={{ fontSize: '3rem', marginBottom: 16 }}>🔍</div>
            <p>No products found. Try a different filter.</p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: 28,
          }}>
            {filtered.map((p, i) => (
              <div key={p.id} style={{ animation: `fadeUp 0.5s ${i * 0.05}s ease both` }}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}