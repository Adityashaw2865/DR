import { useState, useEffect } from 'react'
import { api } from '../../utils/api.js'

const EMPTY = { icon:'🩺', title:'', desc:'', status:'Active' }
const ICONS  = ['🩺','🛡️','💊','🌡️','🔬','👨‍👩‍👧','❤️','🏥','💉','🧬','🫀','🦴']

// Backend Service uses description/active — map to this UI's desc/status.
function fromApi(s) {
  return {
    id: s._id,
    icon: s.icon || '🩺',
    title: s.name,
    desc: s.description || '',
    status: s.active ? 'Active' : 'Inactive',
  }
}

function toApi(form) {
  return {
    name: form.title,
    description: form.desc,
    icon: form.icon,
    active: form.status === 'Active',
  }
}

export default function AdminServices() {
  const [services, setServices] = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState('')
  const [editing, setEditing]   = useState(null)
  const [form, setForm]         = useState(EMPTY)
  const [saving, setSaving]     = useState(false)

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    setError('')
    try {
      const rows = await api.get('/services/admin/all')
      setServices(rows.map(fromApi))
    } catch (err) {
      setError(err.message || 'Failed to load services')
    } finally {
      setLoading(false)
    }
  }

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const openNew  = () => { setForm(EMPTY); setEditing('new') }
  const openEdit = (s) => { setForm({ icon:s.icon, title:s.title, desc:s.desc, status:s.status }); setEditing(s.id) }

  const save = async () => {
    if (!form.title.trim()) return
    setSaving(true)
    setError('')
    try {
      if (editing === 'new') {
        await api.post('/services', toApi(form))
      } else {
        await api.put(`/services/${editing}`, toApi(form))
      }
      await load()
      setEditing(null)
    } catch (err) {
      setError(err.message || 'Failed to save service')
    } finally {
      setSaving(false)
    }
  }

  const del = async (id) => {
    if (!window.confirm('Delete this service?')) return
    const prev = services
    setServices(s => s.filter(x => x.id !== id))
    try {
      await api.delete(`/services/${id}`)
    } catch (err) {
      setError(err.message || 'Failed to delete service')
      setServices(prev)
    }
  }

  const toggle = async (svc) => {
    const nextStatus = svc.status === 'Active' ? 'Inactive' : 'Active'
    setServices(s => s.map(x => x.id === svc.id ? { ...x, status: nextStatus } : x))
    try {
      await api.put(`/services/${svc.id}`, { active: nextStatus === 'Active' })
    } catch (err) {
      setError(err.message || 'Failed to update service')
      load()
    }
  }

  if (loading) return <div style={{ padding: 40, textAlign: 'center', color: '#64748B' }}>Loading services…</div>

  if (editing !== null) return (
    <div>
      <div style={{ display:'flex', alignItems:'center', gap:14, marginBottom:24 }}>
        <button onClick={() => setEditing(null)} style={{ background:'#F8FAFC', border:'1px solid #E2E8F0', borderRadius:8, padding:'8px 14px', cursor:'pointer', fontSize:13, fontWeight:700, fontFamily:"'Nunito',sans-serif" }}>← Back</button>
        <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:'1.5rem', fontWeight:700, color:'#0B1120' }}>{editing==='new'?'Add New Service':'Edit Service'}</h2>
      </div>
      {error && (
        <div style={{ background:'#FEF2F2', border:'1px solid #FECACA', borderRadius:10, padding:'10px 14px', fontSize:13, color:'#DC2626', marginBottom:16, fontWeight:600, maxWidth:600 }}>
          ⚠️ {error}
        </div>
      )}
      <div style={{ background:'#fff', borderRadius:16, border:'1px solid #E2E8F0', padding:'28px 32px', maxWidth:600 }}>
        <div style={{ marginBottom:18 }}>
          <label style={{ display:'block', fontSize:13, fontWeight:700, color:'#1E293B', marginBottom:10 }}>Select Icon</label>
          <div style={{ display:'flex', gap:10, flexWrap:'wrap' }}>
            {ICONS.map(ic => (
              <div key={ic} onClick={() => set('icon',ic)} style={{ width:44, height:44, borderRadius:10, background: form.icon===ic?'#064E3B':'#F8FAFC', border:`2px solid ${form.icon===ic?'#059669':'#E2E8F0'}`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:20, cursor:'pointer', transition:'all .2s' }}>{ic}</div>
            ))}
          </div>
        </div>
        <div style={{ marginBottom:16 }}>
          <label style={{ display:'block', fontSize:13, fontWeight:700, color:'#1E293B', marginBottom:8 }}>Service Title *</label>
          <input value={form.title} onChange={e => set('title',e.target.value)} placeholder="Service name…"
            style={{ width:'100%', padding:'12px 14px', borderRadius:10, border:'1.5px solid #E2E8F0', fontSize:15, fontFamily:"'Nunito',sans-serif", outline:'none' }}
            onFocus={e=>e.target.style.borderColor='#059669'} onBlur={e=>e.target.style.borderColor='#E2E8F0'} />
        </div>
        <div style={{ marginBottom:16 }}>
          <label style={{ display:'block', fontSize:13, fontWeight:700, color:'#1E293B', marginBottom:8 }}>Description</label>
          <textarea value={form.desc} onChange={e => set('desc',e.target.value)} rows={4} placeholder="Brief service description…"
            style={{ width:'100%', padding:'12px 14px', borderRadius:10, border:'1.5px solid #E2E8F0', fontSize:14, fontFamily:"'Nunito',sans-serif", resize:'vertical', outline:'none' }}
            onFocus={e=>e.target.style.borderColor='#059669'} onBlur={e=>e.target.style.borderColor='#E2E8F0'} />
        </div>
        <div style={{ marginBottom:24 }}>
          <label style={{ display:'block', fontSize:13, fontWeight:700, color:'#1E293B', marginBottom:8 }}>Status</label>
          <select value={form.status} onChange={e => set('status',e.target.value)} style={{ width:'100%', padding:'12px 14px', borderRadius:10, border:'1.5px solid #E2E8F0', fontSize:14, fontFamily:"'Nunito',sans-serif", outline:'none' }}>
            <option>Active</option><option>Inactive</option>
          </select>
        </div>
        <div style={{ display:'flex', gap:12 }}>
          <button onClick={save} disabled={saving} style={{ padding:'12px 28px', borderRadius:10, background:'linear-gradient(135deg,#064E3B,#059669)', color:'#fff', border:'none', fontWeight:700, cursor: saving ? 'not-allowed' : 'pointer', fontSize:14, fontFamily:"'Nunito',sans-serif", opacity: saving ? .6 : 1 }}>
            {saving ? 'Saving…' : editing==='new'?'✓ Add Service':'✓ Save Changes'}
          </button>
          <button onClick={()=>setEditing(null)} style={{ padding:'12px 20px', borderRadius:10, background:'#F8FAFC', border:'1px solid #E2E8F0', color:'#64748B', fontWeight:700, cursor:'pointer', fontSize:14, fontFamily:"'Nunito',sans-serif" }}>Cancel</button>
        </div>
      </div>
    </div>
  )

  return (
    <div>
      {error && (
        <div style={{ background:'#FEF2F2', border:'1px solid #FECACA', borderRadius:10, padding:'10px 14px', fontSize:13, color:'#DC2626', marginBottom:16, fontWeight:600 }}>
          ⚠️ {error}
        </div>
      )}
      <div style={{ display:'flex', justifyContent:'flex-end', marginBottom:22 }}>
        <button onClick={openNew} style={{ padding:'11px 22px', borderRadius:10, background:'linear-gradient(135deg,#064E3B,#059669)', color:'#fff', border:'none', fontWeight:700, cursor:'pointer', fontSize:14, fontFamily:"'Nunito',sans-serif" }}>
          + Add Service
        </button>
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(320px,1fr))', gap:18 }}>
        {services.map(s => (
          <div key={s.id} style={{ background:'#fff', borderRadius:16, border:'1px solid #E2E8F0', padding:'20px 22px', boxShadow:'0 2px 10px rgba(0,0,0,.05)' }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:12 }}>
              <div style={{ display:'flex', gap:12, alignItems:'center' }}>
                <div style={{ width:48, height:48, borderRadius:12, background:'#ECFDF5', display:'flex', alignItems:'center', justifyContent:'center', fontSize:22 }}>{s.icon}</div>
                <div>
                  <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:17, fontWeight:700, color:'#0B1120' }}>{s.title}</h3>
                  <span style={{ background: s.status==='Active'?'#ECFDF5':'#F8FAFC', color: s.status==='Active'?'#059669':'#64748B', padding:'2px 10px', borderRadius:99, fontSize:11, fontWeight:700 }}>{s.status}</span>
                </div>
              </div>
            </div>
            <p style={{ fontSize:13, color:'#64748B', lineHeight:1.7, marginBottom:16 }}>{s.desc}</p>
            <div style={{ display:'flex', gap:8 }}>
              <button onClick={() => openEdit(s)} style={{ padding:'7px 14px', borderRadius:8, background:'#ECFDF5', border:'1px solid #D1FAE5', color:'#059669', fontSize:12, fontWeight:700, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>✏️ Edit</button>
              <button onClick={() => toggle(s)} style={{ padding:'7px 14px', borderRadius:8, background:'#F8FAFC', border:'1px solid #E2E8F0', color:'#64748B', fontSize:12, fontWeight:700, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>{s.status==='Active'?'Deactivate':'Activate'}</button>
              <button onClick={() => del(s.id)} style={{ padding:'7px 10px', borderRadius:8, background:'#FEF2F2', border:'1px solid #FECACA', color:'#DC2626', fontSize:12, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>🗑</button>
            </div>
          </div>
        ))}
        {services.length === 0 && (
          <div style={{ padding:'40px', textAlign:'center', color:'#64748B', fontSize:14 }}>No services yet. Add your first one above.</div>
        )}
      </div>
    </div>
  )
}