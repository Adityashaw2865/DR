import { useState, useEffect } from 'react'
import { api } from '../../utils/api.js'

const STATUS_COLOR = { Confirmed:'#059669', Pending:'#D97706', Cancelled:'#DC2626', Completed:'#7C3AED' }
const STATUS_BG    = { Confirmed:'#ECFDF5', Pending:'#FFFBEB', Cancelled:'#FEF2F2', Completed:'#F5F3FF' }

// Backend stores status lowercase ('pending'…); UI shows Title Case.
const toTitle  = s => s ? s[0].toUpperCase() + s.slice(1) : s
const toLower  = s => s ? s.toLowerCase() : s

// Map a backend appointment doc to the shape this page's UI expects.
function fromApi(a) {
  return {
    id: a._id,
    name: a.name,
    phone: a.phone,
    email: a.email,
    service: a.service,
    date: a.preferredDate,
    time: a.preferredTime,
    symptoms: a.message,
    status: toTitle(a.status),
  }
}

export default function AdminAppointments() {
  const [data, setData]       = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')
  const [filter, setFilter]   = useState('All')
  const [search, setSearch]   = useState('')
  const [selected, setSelected] = useState(null)

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    setError('')
    try {
      const rows = await api.get('/appointments')
      setData(rows.map(fromApi))
    } catch (err) {
      setError(err.message || 'Failed to load appointments')
    } finally {
      setLoading(false)
    }
  }

  const statuses = ['All','Pending','Confirmed','Completed','Cancelled']

  const filtered = data.filter(a => {
    const matchFilter = filter === 'All' || a.status === filter
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) || a.service.toLowerCase().includes(search.toLowerCase())
    return matchFilter && matchSearch
  })

  const updateStatus = async (id, status) => {
    // optimistic update
    setData(d => d.map(a => a.id === id ? { ...a, status } : a))
    if (selected?.id === id) setSelected(s => ({ ...s, status }))
    try {
      await api.patch(`/appointments/${id}/status`, { status: toLower(status) })
    } catch (err) {
      setError(err.message || 'Failed to update status')
      load() // revert to server truth on failure
    }
  }

  const deleteRow = async (id) => {
    const prev = data
    setData(d => d.filter(a => a.id !== id))
    if (selected?.id === id) setSelected(null)
    try {
      await api.delete(`/appointments/${id}`)
    } catch (err) {
      setError(err.message || 'Failed to delete appointment')
      setData(prev)
    }
  }

  const counts = statuses.slice(1).reduce((acc, s) => ({ ...acc, [s]: data.filter(a => a.status === s).length }), {})

  if (loading) return <div style={{ padding: 40, textAlign: 'center', color: '#64748B' }}>Loading appointments…</div>

  return (
    <div>
      {error && (
        <div style={{ background:'#FEF2F2', border:'1px solid #FECACA', borderRadius:10, padding:'10px 14px', fontSize:13, color:'#DC2626', marginBottom:16, fontWeight:600 }}>
          ⚠️ {error}
        </div>
      )}

      {/* Status tabs */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
        {statuses.map(s => (
          <button key={s} onClick={() => setFilter(s)} style={{ padding: '8px 18px', borderRadius: 99, border: `2px solid ${filter === s ? '#059669' : '#E2E8F0'}`, background: filter === s ? '#059669' : '#fff', color: filter === s ? '#fff' : '#64748B', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: "'Nunito',sans-serif", transition: 'all .2s' }}>
            {s} {s !== 'All' && counts[s] > 0 && <span style={{ background: filter === s ? 'rgba(255,255,255,.3)' : '#ECFDF5', color: filter === s ? '#fff' : '#059669', borderRadius: 99, padding: '1px 8px', marginLeft: 4, fontSize: 11 }}>{counts[s]}</span>}
          </button>
        ))}
      </div>

      {/* Search */}
      <div style={{ marginBottom: 20 }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍  Search by patient name or service…"
          style={{ width: '100%', maxWidth: 360, padding: '11px 16px', borderRadius: 10, border: '1.5px solid #E2E8F0', fontSize: 14, fontFamily: "'Nunito',sans-serif", outline: 'none' }}
          onFocus={e => e.target.style.borderColor = '#059669'}
          onBlur={e => e.target.style.borderColor = '#E2E8F0'} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 340px' : '1fr', gap: 20 }}>
        {/* Table */}
        <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E2E8F0', overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
              <thead>
                <tr style={{ background: '#F8FAFC' }}>
                  {['Patient','Service','Date & Time','Status','Actions'].map(h => (
                    <th key={h} style={{ padding: '12px 18px', textAlign: 'left', fontSize: 11, fontWeight: 800, color: '#64748B', letterSpacing: .5, textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(a => (
                  <tr key={a.id} style={{ borderBottom: '1px solid #F1F5F9', cursor: 'pointer', background: selected?.id === a.id ? '#ECFDF5' : 'transparent' }}
                    onMouseEnter={e => { if (selected?.id !== a.id) e.currentTarget.style.background = '#F8FAFC' }}
                    onMouseLeave={e => { if (selected?.id !== a.id) e.currentTarget.style.background = 'transparent' }}
                    onClick={() => setSelected(selected?.id === a.id ? null : a)}>
                    <td style={{ padding: '14px 18px' }}>
                      <div style={{ fontWeight: 700, color: '#0B1120' }}>{a.name}</div>
                      <div style={{ fontSize: 12, color: '#64748B' }}>{a.phone}</div>
                    </td>
                    <td style={{ padding: '14px 18px', color: '#64748B', fontSize: 13 }}>{a.service}</td>
                    <td style={{ padding: '14px 18px' }}>
                      <div style={{ fontWeight: 600, color: '#0B1120', fontSize: 13 }}>{a.date}</div>
                      <div style={{ fontSize: 12, color: '#64748B' }}>{a.time}</div>
                    </td>
                    <td style={{ padding: '14px 18px' }}>
                      <span style={{ background: STATUS_BG[a.status], color: STATUS_COLOR[a.status], padding: '4px 12px', borderRadius: 99, fontSize: 12, fontWeight: 700 }}>{a.status}</span>
                    </td>
                    <td style={{ padding: '14px 18px' }} onClick={e => e.stopPropagation()}>
                      <div style={{ display: 'flex', gap: 6 }}>
                        {a.status === 'Pending' && (
                          <button onClick={() => updateStatus(a.id, 'Confirmed')} style={{ padding: '5px 10px', borderRadius: 7, background: '#ECFDF5', border: '1px solid #D1FAE5', color: '#059669', fontSize: 11, fontWeight: 700, cursor: 'pointer', fontFamily: "'Nunito',sans-serif" }}>✓ Confirm</button>
                        )}
                        {a.status === 'Confirmed' && (
                          <button onClick={() => updateStatus(a.id, 'Completed')} style={{ padding: '5px 10px', borderRadius: 7, background: '#F5F3FF', border: '1px solid #DDD6FE', color: '#7C3AED', fontSize: 11, fontWeight: 700, cursor: 'pointer', fontFamily: "'Nunito',sans-serif" }}>✓ Done</button>
                        )}
                        {a.status !== 'Cancelled' && (
                          <button onClick={() => updateStatus(a.id, 'Cancelled')} style={{ padding: '5px 10px', borderRadius: 7, background: '#FEF2F2', border: '1px solid #FECACA', color: '#DC2626', fontSize: 11, fontWeight: 700, cursor: 'pointer', fontFamily: "'Nunito',sans-serif" }}>✕</button>
                        )}
                        <button onClick={() => deleteRow(a.id)} style={{ padding: '5px 8px', borderRadius: 7, background: '#F8FAFC', border: '1px solid #E2E8F0', color: '#64748B', fontSize: 11, cursor: 'pointer', fontFamily: "'Nunito',sans-serif" }}>🗑</button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={5} style={{ padding: '40px', textAlign: 'center', color: '#64748B', fontSize: 14 }}>No appointments found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detail Panel */}
        {selected && (
          <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E2E8F0', padding: '22px', height: 'fit-content' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
              <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.2rem', fontWeight: 700, color: '#0B1120' }}>Appointment Details</h3>
              <button onClick={() => setSelected(null)} style={{ background: '#F8FAFC', border: 'none', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 14 }}>✕</button>
            </div>
            <span style={{ background: STATUS_BG[selected.status], color: STATUS_COLOR[selected.status], padding: '4px 14px', borderRadius: 99, fontSize: 12, fontWeight: 700, display: 'inline-block', marginBottom: 18 }}>{selected.status}</span>
            {[['👤 Patient',selected.name],['📞 Phone',selected.phone],['✉️ Email',selected.email],['🩺 Service',selected.service],['📅 Date',selected.date],['🕐 Time',selected.time],['📋 Notes',selected.symptoms || 'None provided']].map(([k,v]) => (
              <div key={k} style={{ padding: '10px 0', borderBottom: '1px solid #F1F5F9' }}>
                <div style={{ fontSize: 11, color: '#64748B', fontWeight: 700, textTransform: 'uppercase', letterSpacing: .5, marginBottom: 3 }}>{k}</div>
                <div style={{ fontSize: 14, color: '#1E293B', fontWeight: 600 }}>{v}</div>
              </div>
            ))}
            <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {selected.status === 'Pending' && <button onClick={() => updateStatus(selected.id, 'Confirmed')} style={{ padding: '10px', borderRadius: 10, background: 'linear-gradient(135deg,#064E3B,#059669)', color: '#fff', border: 'none', fontWeight: 700, cursor: 'pointer', fontFamily: "'Nunito',sans-serif" }}>✓ Confirm Appointment</button>}
              {selected.status === 'Confirmed' && <button onClick={() => updateStatus(selected.id, 'Completed')} style={{ padding: '10px', borderRadius: 10, background: '#7C3AED', color: '#fff', border: 'none', fontWeight: 700, cursor: 'pointer', fontFamily: "'Nunito',sans-serif" }}>✓ Mark as Completed</button>}
              {selected.status !== 'Cancelled' && <button onClick={() => updateStatus(selected.id, 'Cancelled')} style={{ padding: '10px', borderRadius: 10, background: '#FEF2F2', color: '#DC2626', border: '1px solid #FECACA', fontWeight: 700, cursor: 'pointer', fontFamily: "'Nunito',sans-serif" }}>✕ Cancel Appointment</button>}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}