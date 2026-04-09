export default function Badge({ label }) {
  if (!label) return null
  const colors = {
    Sale: { bg: '#c8956c', color: '#fff' },
    New:  { bg: '#1a1a18', color: '#fff' },
  }
  const style = colors[label] || { bg: '#7a7a72', color: '#fff' }
  return (
    <span style={{
      background: style.bg,
      color: style.color,
      fontSize: '0.65rem',
      fontWeight: 600,
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      padding: '3px 10px',
      borderRadius: '2px',
      position: 'absolute',
      top: 14,
      left: 14,
      zIndex: 2,
    }}>
      {label}
    </span>
  )
}