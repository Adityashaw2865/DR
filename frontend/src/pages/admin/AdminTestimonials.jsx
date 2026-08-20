import { useState, useEffect } from 'react'
import { api } from '../../utils/api.js'

const STATUS_COLOR = { Approved:'#059669', Pending:'#D97706' }
const STATUS_BG    = { Approved:'#ECFDF5', Pending:'#FFFBEB' }

const Stars = ({ n }) => <span style={{ color:'#F59E0B', fontSize:15 }}>{'★'.repeat(n)}{'☆'.repeat(5-n)}</span>

// Backend Testimonial has no `role` or `Hidden` state — only patientName,
// rating, message, approved (bool). Map approved -> Approved/Pending.
function fromApi(t) {
  return {
    id: t._id,
    name: t.patientName,
    rating: t.rating,
    text: t.message,
    date: (t.createdAt || '').slice(0, 10),
    status: t.approved ? 'Approved' : 'Pending',
  }
}

export default function AdminTestimonials() {
  const [items, setItems]     = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')
  const [filter, setFilter]   = useState('All')

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    setError('')
    try {
      const rows = await api.get('/testimonials/admin/all')
      setItems(rows.map(fromApi))
    } catch (err) {
      setError(err.message || 'Failed to load testimonials')
    } finally {
      setLoading(false)
    }
  }

  const setStatus = async (id, status) => {
    setItems(t => t.map(x => x.id === id ? { ...x, status } : x))
    try {
      await api.put(`/testimonials/${id}`, { approved: status === 'Approved' })
    } catch (err) {
      setError(err.message || 'Failed to update testimonial')
      load()
    }
  }

  const del = async (id) => {
    if (!window.confirm('Delete this review?')) return
    const prev = items
    setItems(t => t.filter(x => x.id !== id))
    try {
      await api.delete(`/testimonials/${id}`)
    } catch (err) {
      setError(err.message || 'Failed to delete testimonial')
      setItems(prev)
    }
  }

  const filtered = filter === 'All' ? items : items.filter(t => t.status === filter)
  const counts   = { All:items.length, Approved:items.filter(x=>x.status==='Approved').length, Pending:items.filter(x=>x.status==='Pending').length }

  if (loading) return <div style={{ padding: 40, textAlign: 'center', color: '#64748B' }}>Loading testimonials…</div>

  return (
    <div>
      {error && (
        <div style={{ background:'#FEF2F2', border:'1px solid #FECACA', borderRadius:10, padding:'10px 14px', fontSize:13, color:'#DC2626', marginBottom:16, fontWeight:600 }}>
          ⚠️ {error}
        </div>
      )}

      {/* Filter Tabs */}
      <div style={{ display:'flex', gap:10, marginBottom:24, flexWrap:'wrap' }}>
        {['All','Pending','Approved'].map(s => (
          <button key={s} onClick={() => setFilter(s)} style={{ padding:'8px 18px', borderRadius:99, border:`2px solid ${filter===s?'#059669':'#E2E8F0'}`, background: filter===s?'#059669':'#fff', color: filter===s?'#fff':'#64748B', fontSize:13, fontWeight:700, cursor:'pointer', fontFamily:"'Nunito',sans-serif", transition:'all .2s' }}>
            {s} <span style={{ marginLeft:4, background: filter===s?'rgba(255,255,255,.25)':'#F1F5F9', color: filter===s?'#fff':'#64748B', borderRadius:99, padding:'1px 8px', fontSize:11 }}>{counts[s]}</span>
          </button>
        ))}
      </div>

      {/* Pending alert */}
      {counts.Pending > 0 && (
        <div style={{ background:'#FFFBEB', border:'1px solid #FDE68A', borderRadius:12, padding:'12px 18px', marginBottom:20, fontSize:14, color:'#92400E', fontWeight:600 }}>
          ⚠️ {counts.Pending} review{counts.Pending>1?'s':''} waiting for approval.
        </div>
      )}

      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(340px,1fr))', gap:18 }}>
        {filtered.map(t => (
          <div key={t.id} style={{ background:'#fff', borderRadius:16, border:'1px solid #E2E8F0', padding:'20px 22px', boxShadow:'0 2px 10px rgba(0,0,0,.05)' }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:10 }}>
              <div>
                <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:17, fontWeight:700, color:'#0B1120' }}>{t.name}</div>
                <div style={{ fontSize:12, color:'#64748B' }}>{t.date}</div>
              </div>
              <span style={{ background:STATUS_BG[t.status], color:STATUS_COLOR[t.status], padding:'3px 12px', borderRadius:99, fontSize:11, fontWeight:700, flexShrink:0 }}>{t.status}</span>
            </div>
            <Stars n={t.rating} />
            <p style={{ fontSize:14, color:'#475569', lineHeight:1.7, margin:'10px 0 16px', fontStyle:'italic' }}>"{t.text}"</p>
            <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
              {t.status !== 'Approved' && (
                <button onClick={() => setStatus(t.id,'Approved')} style={{ padding:'6px 12px', borderRadius:8, background:'#ECFDF5', border:'1px solid #D1FAE5', color:'#059669', fontSize:12, fontWeight:700, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>✓ Approve</button>
              )}
              {t.status === 'Approved' && (
                <button onClick={() => setStatus(t.id,'Pending')} style={{ padding:'6px 12px', borderRadius:8, background:'#F8FAFC', border:'1px solid #E2E8F0', color:'#64748B', fontSize:12, fontWeight:700, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>↩ Unapprove</button>
              )}
              <button onClick={() => del(t.id)} style={{ padding:'6px 10px', borderRadius:8, background:'#F8FAFC', border:'1px solid #E2E8F0', color:'#64748B', fontSize:12, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>🗑</button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div style={{ padding:'40px', textAlign:'center', color:'#64748B', fontSize:14 }}>No testimonials found.</div>
        )}
      </div>
    </div>
  )
}