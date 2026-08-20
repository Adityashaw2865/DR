import { useState, useEffect } from 'react'
import { api } from '../../utils/api.js'

const TAGS = ['Preventive Care','Nutrition','Wellness','Chronic Illness','News','General']

const EMPTY = { title:'', tag:'Preventive Care', excerpt:'', content:'', status:'Draft' }

// Backend BlogPost uses tags[] (array) and published (boolean) — map to
// this UI's single `tag` string and Draft/Published `status`.
function fromApi(p) {
  return {
    id: p._id,
    title: p.title,
    tag: (p.tags && p.tags[0]) || 'General',
    date: (p.createdAt || '').slice(0, 10),
    status: p.published ? 'Published' : 'Draft',
    excerpt: p.excerpt || '',
    content: p.content || '',
  }
}

function toApi(form) {
  return {
    title: form.title,
    excerpt: form.excerpt,
    content: form.content,
    tags: [form.tag],
    published: form.status === 'Published',
  }
}

export default function AdminBlog() {
  const [posts, setPosts]     = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')
  const [editing, setEditing] = useState(null)   // null = list, 'new' = new, id = edit
  const [form, setForm]       = useState(EMPTY)
  const [search, setSearch]   = useState('')
  const [saving, setSaving]   = useState(false)

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    setError('')
    try {
      const rows = await api.get('/blog/admin/all')
      setPosts(rows.map(fromApi))
    } catch (err) {
      setError(err.message || 'Failed to load posts')
    } finally {
      setLoading(false)
    }
  }

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const openNew  = () => { setForm(EMPTY); setEditing('new') }
  const openEdit = (p) => { setForm({ title:p.title, tag:p.tag, excerpt:p.excerpt, content:p.content||'', status:p.status }); setEditing(p.id) }

  const save = async () => {
    if (!form.title.trim()) return
    setSaving(true)
    setError('')
    try {
      if (editing === 'new') {
        await api.post('/blog', toApi(form))
      } else {
        await api.put(`/blog/${editing}`, toApi(form))
      }
      await load()
      setEditing(null)
    } catch (err) {
      setError(err.message || 'Failed to save post')
    } finally {
      setSaving(false)
    }
  }

  const del = async (id) => {
    if (!window.confirm('Delete this post?')) return
    const prev = posts
    setPosts(p => p.filter(x => x.id !== id))
    try {
      await api.delete(`/blog/${id}`)
    } catch (err) {
      setError(err.message || 'Failed to delete post')
      setPosts(prev)
    }
  }

  const toggle = async (post) => {
    const nextStatus = post.status === 'Published' ? 'Draft' : 'Published'
    setPosts(p => p.map(x => x.id === post.id ? { ...x, status: nextStatus } : x))
    try {
      await api.put(`/blog/${post.id}`, { published: nextStatus === 'Published' })
    } catch (err) {
      setError(err.message || 'Failed to update post')
      load()
    }
  }

  const filtered = posts.filter(p => p.title.toLowerCase().includes(search.toLowerCase()))

  if (loading) return <div style={{ padding: 40, textAlign: 'center', color: '#64748B' }}>Loading posts…</div>

  if (editing !== null) return (
    <div>
      <div style={{ display:'flex', alignItems:'center', gap:14, marginBottom:24 }}>
        <button onClick={() => setEditing(null)} style={{ background:'#F8FAFC', border:'1px solid #E2E8F0', borderRadius:8, padding:'8px 14px', cursor:'pointer', fontSize:13, fontWeight:700, fontFamily:"'Nunito',sans-serif" }}>← Back</button>
        <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:'1.5rem', fontWeight:700, color:'#0B1120' }}>{editing === 'new' ? 'New Blog Post' : 'Edit Post'}</h2>
      </div>
      {error && (
        <div style={{ background:'#FEF2F2', border:'1px solid #FECACA', borderRadius:10, padding:'10px 14px', fontSize:13, color:'#DC2626', marginBottom:16, fontWeight:600, maxWidth:760 }}>
          ⚠️ {error}
        </div>
      )}
      <div style={{ background:'#fff', borderRadius:16, border:'1px solid #E2E8F0', padding:'28px 32px', maxWidth:760 }}>
        <div style={{ marginBottom:18 }}>
          <label style={{ display:'block', fontSize:13, fontWeight:700, color:'#1E293B', marginBottom:8 }}>Post Title *</label>
          <input value={form.title} onChange={e => set('title',e.target.value)} placeholder="Enter post title…"
            style={{ width:'100%', padding:'12px 14px', borderRadius:10, border:'1.5px solid #E2E8F0', fontSize:15, fontFamily:"'Nunito',sans-serif", outline:'none' }}
            onFocus={e=>e.target.style.borderColor='#059669'} onBlur={e=>e.target.style.borderColor='#E2E8F0'} />
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:18 }}>
          <div>
            <label style={{ display:'block', fontSize:13, fontWeight:700, color:'#1E293B', marginBottom:8 }}>Category</label>
            <select value={form.tag} onChange={e => set('tag',e.target.value)} style={{ width:'100%', padding:'12px 14px', borderRadius:10, border:'1.5px solid #E2E8F0', fontSize:14, fontFamily:"'Nunito',sans-serif", outline:'none' }}>
              {TAGS.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label style={{ display:'block', fontSize:13, fontWeight:700, color:'#1E293B', marginBottom:8 }}>Status</label>
            <select value={form.status} onChange={e => set('status',e.target.value)} style={{ width:'100%', padding:'12px 14px', borderRadius:10, border:'1.5px solid #E2E8F0', fontSize:14, fontFamily:"'Nunito',sans-serif", outline:'none' }}>
              <option>Draft</option><option>Published</option>
            </select>
          </div>
        </div>
        <div style={{ marginBottom:18 }}>
          <label style={{ display:'block', fontSize:13, fontWeight:700, color:'#1E293B', marginBottom:8 }}>Excerpt (short summary)</label>
          <textarea value={form.excerpt} onChange={e => set('excerpt',e.target.value)} rows={3} placeholder="Short description shown on blog listing…"
            style={{ width:'100%', padding:'12px 14px', borderRadius:10, border:'1.5px solid #E2E8F0', fontSize:14, fontFamily:"'Nunito',sans-serif", resize:'vertical', outline:'none' }}
            onFocus={e=>e.target.style.borderColor='#059669'} onBlur={e=>e.target.style.borderColor='#E2E8F0'} />
        </div>
        <div style={{ marginBottom:24 }}>
          <label style={{ display:'block', fontSize:13, fontWeight:700, color:'#1E293B', marginBottom:8 }}>Full Content</label>
          <textarea value={form.content} onChange={e => set('content',e.target.value)} rows={10} placeholder="Write your full article content here…"
            style={{ width:'100%', padding:'12px 14px', borderRadius:10, border:'1.5px solid #E2E8F0', fontSize:14, fontFamily:"'Nunito',sans-serif", resize:'vertical', outline:'none' }}
            onFocus={e=>e.target.style.borderColor='#059669'} onBlur={e=>e.target.style.borderColor='#E2E8F0'} />
        </div>
        <div style={{ display:'flex', gap:12 }}>
          <button onClick={save} disabled={saving} style={{ padding:'12px 28px', borderRadius:10, background:'linear-gradient(135deg,#064E3B,#059669)', color:'#fff', border:'none', fontWeight:700, cursor: saving ? 'not-allowed' : 'pointer', fontSize:14, fontFamily:"'Nunito',sans-serif", opacity: saving ? .6 : 1 }}>
            {saving ? 'Saving…' : editing === 'new' ? '✓ Publish Post' : '✓ Save Changes'}
          </button>
          <button onClick={() => setEditing(null)} style={{ padding:'12px 20px', borderRadius:10, background:'#F8FAFC', border:'1px solid #E2E8F0', color:'#64748B', fontWeight:700, cursor:'pointer', fontSize:14, fontFamily:"'Nunito',sans-serif" }}>Cancel</button>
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
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:22, flexWrap:'wrap', gap:12 }}>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="🔍  Search posts…"
          style={{ padding:'10px 16px', borderRadius:10, border:'1.5px solid #E2E8F0', fontSize:14, fontFamily:"'Nunito',sans-serif", outline:'none', width:280 }}
          onFocus={e=>e.target.style.borderColor='#059669'} onBlur={e=>e.target.style.borderColor='#E2E8F0'} />
        <button onClick={openNew} style={{ padding:'11px 22px', borderRadius:10, background:'linear-gradient(135deg,#064E3B,#059669)', color:'#fff', border:'none', fontWeight:700, cursor:'pointer', fontSize:14, fontFamily:"'Nunito',sans-serif" }}>
          + New Post
        </button>
      </div>

      <div style={{ background:'#fff', borderRadius:16, border:'1px solid #E2E8F0', overflow:'hidden' }}>
        <table style={{ width:'100%', borderCollapse:'collapse', fontSize:14 }}>
          <thead>
            <tr style={{ background:'#F8FAFC' }}>
              {['Title','Category','Date','Status','Actions'].map(h => (
                <th key={h} style={{ padding:'12px 18px', textAlign:'left', fontSize:11, fontWeight:800, color:'#64748B', letterSpacing:.5, textTransform:'uppercase' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id} style={{ borderBottom:'1px solid #F1F5F9' }}
                onMouseEnter={e=>e.currentTarget.style.background='#F8FAFC'}
                onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                <td style={{ padding:'14px 18px' }}>
                  <div style={{ fontWeight:700, color:'#0B1120' }}>{p.title}</div>
                  <div style={{ fontSize:12, color:'#64748B', marginTop:2 }}>{p.excerpt.slice(0,60)}…</div>
                </td>
                <td style={{ padding:'14px 18px' }}><span style={{ background:'#ECFDF5', color:'#059669', padding:'3px 10px', borderRadius:99, fontSize:11, fontWeight:700 }}>{p.tag}</span></td>
                <td style={{ padding:'14px 18px', color:'#64748B', fontSize:13 }}>{p.date}</td>
                <td style={{ padding:'14px 18px' }}>
                  <span style={{ background: p.status==='Published'?'#ECFDF5':'#F8FAFC', color: p.status==='Published'?'#059669':'#64748B', padding:'3px 10px', borderRadius:99, fontSize:11, fontWeight:700 }}>{p.status}</span>
                </td>
                <td style={{ padding:'14px 18px' }}>
                  <div style={{ display:'flex', gap:6 }}>
                    <button onClick={() => openEdit(p)} style={{ padding:'5px 10px', borderRadius:7, background:'#ECFDF5', border:'1px solid #D1FAE5', color:'#059669', fontSize:11, fontWeight:700, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>✏️ Edit</button>
                    <button onClick={() => toggle(p)} style={{ padding:'5px 10px', borderRadius:7, background:'#F8FAFC', border:'1px solid #E2E8F0', color:'#64748B', fontSize:11, fontWeight:700, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>{p.status==='Published'?'Unpublish':'Publish'}</button>
                    <button onClick={() => del(p.id)} style={{ padding:'5px 8px', borderRadius:7, background:'#FEF2F2', border:'1px solid #FECACA', color:'#DC2626', fontSize:11, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>🗑</button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={5} style={{ padding:'40px', textAlign:'center', color:'#64748B', fontSize:14 }}>No posts found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}