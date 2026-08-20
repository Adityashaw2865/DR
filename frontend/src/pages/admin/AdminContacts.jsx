import { useState, useEffect } from 'react'
import { api } from '../../utils/api.js'

const STATUS_COLOR = { Unread:'#D97706', Read:'#059669' }
const STATUS_BG    = { Unread:'#FFFBEB', Read:'#ECFDF5' }

// Backend only tracks a `read` boolean — map it to the two statuses this UI shows.
function fromApi(c) {
  return {
    id: c._id,
    name: c.name,
    email: c.email,
    phone: c.phone,
    subject: c.subject || 'General Inquiry',
    message: c.message,
    date: (c.createdAt || '').slice(0, 10),
    status: c.read ? 'Read' : 'Unread',
  }
}

export default function AdminContacts() {
  const [items, setItems]     = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')
  const [filter, setFilter]   = useState('All')
  const [selected, setSelected] = useState(null)

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    setError('')
    try {
      const rows = await api.get('/contacts')
      setItems(rows.map(fromApi))
    } catch (err) {
      setError(err.message || 'Failed to load messages')
    } finally {
      setLoading(false)
    }
  }

  const markRead = async (id) => {
    setItems(i => i.map(x => x.id === id ? { ...x, status: 'Read' } : x))
    if (selected?.id === id) setSelected(s => ({ ...s, status: 'Read' }))
    try {
      await api.patch(`/contacts/${id}/read`)
    } catch (err) {
      setError(err.message || 'Failed to mark as read')
      load()
    }
  }

  const del = async (id) => {
    if (!window.confirm('Delete this message?')) return
    const prev = items
    setItems(i => i.filter(x => x.id !== id))
    if (selected?.id === id) setSelected(null)
    try {
      await api.delete(`/contacts/${id}`)
    } catch (err) {
      setError(err.message || 'Failed to delete message')
      setItems(prev)
    }
  }

  const open = (item) => {
    setSelected(item)
    if (item.status === 'Unread') markRead(item.id)
  }

  const filtered = filter === 'All' ? items : items.filter(x => x.status === filter)
  const unread   = items.filter(x => x.status === 'Unread').length

  if (loading) return <div style={{ padding: 40, textAlign: 'center', color: '#64748B' }}>Loading messages…</div>

  return (
    <div>
      {error && (
        <div style={{ background:'#FEF2F2', border:'1px solid #FECACA', borderRadius:10, padding:'10px 14px', fontSize:13, color:'#DC2626', marginBottom:16, fontWeight:600 }}>
          ⚠️ {error}
        </div>
      )}

      {/* Filters */}
      <div style={{ display:'flex', gap:10, marginBottom:22, flexWrap:'wrap', alignItems:'center', justifyContent:'space-between' }}>
        <div style={{ display:'flex', gap:10, flexWrap:'wrap' }}>
          {['All','Unread','Read'].map(s => (
            <button key={s} onClick={() => setFilter(s)} style={{ padding:'8px 18px', borderRadius:99, border:`2px solid ${filter===s?'#059669':'#E2E8F0'}`, background: filter===s?'#059669':'#fff', color: filter===s?'#fff':'#64748B', fontSize:13, fontWeight:700, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>
              {s} {s==='Unread' && unread>0 && <span style={{ background:'#DC2626', color:'#fff', borderRadius:99, padding:'1px 7px', fontSize:10, marginLeft:4 }}>{unread}</span>}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns: selected ? '1fr 380px' : '1fr', gap:20 }}>
        {/* List */}
        <div style={{ background:'#fff', borderRadius:16, border:'1px solid #E2E8F0', overflow:'hidden' }}>
          {filtered.map((item, i) => (
            <div key={item.id}
              onClick={() => open(item)}
              style={{ padding:'16px 20px', borderBottom: i < filtered.length-1 ? '1px solid #F1F5F9' : 'none', cursor:'pointer', background: selected?.id===item.id ? '#ECFDF5' : item.status==='Unread' ? '#FFFBEB' : '#fff', transition:'background .2s', display:'flex', gap:16, alignItems:'flex-start' }}
              onMouseEnter={e => { if(selected?.id!==item.id) e.currentTarget.style.background='#F8FAFC' }}
              onMouseLeave={e => { if(selected?.id!==item.id) e.currentTarget.style.background= item.status==='Unread'?'#FFFBEB':'#fff' }}>
              <div style={{ width:40, height:40, borderRadius:'50%', background:'#ECFDF5', display:'flex', alignItems:'center', justifyContent:'center', fontSize:16, flexShrink:0 }}>
                {item.name.charAt(0)}
              </div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:4 }}>
                  <span style={{ fontWeight: item.status==='Unread' ? 800 : 700, fontSize:14, color:'#0B1120' }}>{item.name}</span>
                  <span style={{ fontSize:11, color:'#94A3B8', flexShrink:0, marginLeft:8 }}>{item.date}</span>
                </div>
                <div style={{ fontSize:13, fontWeight:700, color:'#475569', marginBottom:3 }}>{item.subject}</div>
                <div style={{ fontSize:13, color:'#94A3B8', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{item.message}</div>
              </div>
              <span style={{ background:STATUS_BG[item.status], color:STATUS_COLOR[item.status], padding:'3px 10px', borderRadius:99, fontSize:10, fontWeight:700, flexShrink:0 }}>{item.status}</span>
            </div>
          ))}
          {filtered.length===0 && (
            <div style={{ padding:'48px', textAlign:'center', color:'#94A3B8', fontSize:14 }}>No messages found.</div>
          )}
        </div>

        {/* Detail */}
        {selected && (
          <div style={{ background:'#fff', borderRadius:16, border:'1px solid #E2E8F0', padding:'22px', height:'fit-content' }}>
            <div style={{ display:'flex', justifyContent:'space-between', marginBottom:18 }}>
              <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:'1.2rem', fontWeight:700, color:'#0B1120' }}>Message Detail</h3>
              <button onClick={() => setSelected(null)} style={{ background:'#F8FAFC', border:'none', borderRadius:8, width:28, height:28, cursor:'pointer', fontSize:14 }}>✕</button>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:18 }}>
              <div style={{ width:48, height:48, borderRadius:'50%', background:'#ECFDF5', display:'flex', alignItems:'center', justifyContent:'center', fontSize:20, fontWeight:700, color:'#059669' }}>{selected.name.charAt(0)}</div>
              <div>
                <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:18, fontWeight:700, color:'#0B1120' }}>{selected.name}</div>
                <div style={{ fontSize:13, color:'#64748B' }}>{selected.email} · {selected.phone}</div>
              </div>
            </div>
            <div style={{ background:'#F8FAFC', borderRadius:12, padding:'14px 16px', marginBottom:16 }}>
              <div style={{ fontSize:11, color:'#64748B', fontWeight:700, textTransform:'uppercase', letterSpacing:.5, marginBottom:6 }}>Subject</div>
              <div style={{ fontSize:15, fontWeight:700, color:'#0B1120' }}>{selected.subject}</div>
            </div>
            <div style={{ background:'#F8FAFC', borderRadius:12, padding:'14px 16px', marginBottom:18 }}>
              <div style={{ fontSize:11, color:'#64748B', fontWeight:700, textTransform:'uppercase', letterSpacing:.5, marginBottom:8 }}>Message</div>
              <p style={{ fontSize:14, color:'#475569', lineHeight:1.8 }}>{selected.message}</p>
            </div>
            <div style={{ fontSize:12, color:'#94A3B8', marginBottom:18 }}>Received: {selected.date}</div>
            <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
              <button onClick={() => del(selected.id)} style={{ padding:'10px', borderRadius:10, background:'#FEF2F2', border:'1px solid #FECACA', color:'#DC2626', fontWeight:700, cursor:'pointer', fontFamily:"'Nunito',sans-serif", fontSize:14 }}>🗑 Delete Message</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}