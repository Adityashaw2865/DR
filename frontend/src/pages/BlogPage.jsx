import { useState, useEffect } from 'react'
import { C } from '../constants.js'
import { PageHeader } from '../components/UI.jsx'
import { api } from '../utils/api.js'

const TAGS = ['All','Preventive Care','Nutrition','Wellness','Chronic Illness','News','General']

// Backend BlogPost has no emoji/readTime fields — derive a light default.
function fromApi(p) {
  const words = (p.content || '').split(/\s+/).filter(Boolean).length
  return {
    id: p._id,
    title: p.title,
    excerpt: p.excerpt,
    content: p.content,
    tag: (p.tags && p.tags[0]) || 'General',
    date: (p.createdAt || '').slice(0, 10),
    readTime: `${Math.max(1, Math.round(words / 200))} min read`,
    img: p.coverImage || '📝',
  }
}

export default function BlogPage() {
  const [posts, setPosts]         = useState([])
  const [loading, setLoading]     = useState(true)
  const [error, setError]         = useState('')
  const [activeTag, setActiveTag] = useState('All')
  const [openPost, setOpenPost]   = useState(null)

  useEffect(() => {
    (async () => {
      try {
        const rows = await api.get('/blog')
        setPosts(rows.map(fromApi))
      } catch (err) {
        setError(err.message || 'Failed to load posts')
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  const filtered = activeTag === 'All' ? posts : posts.filter(p => p.tag === activeTag)

  // ── Single Post View ──
  if (openPost) return (
    <div>
      <PageHeader tag={openPost.tag} title={openPost.title} subtitle={`${openPost.date} · ${openPost.readTime}`} />
      <div style={{ maxWidth:760, margin:'0 auto', padding:'56px 24px 80px' }}>
        <button onClick={() => setOpenPost(null)} style={{ background:'#fff', border:`1.5px solid ${C.border}`, borderRadius:10, padding:'8px 16px', cursor:'pointer', fontSize:13, fontWeight:700, color:C.charcoal, marginBottom:28, fontFamily:"'Nunito',sans-serif" }}>
          ← Back to all posts
        </button>
        <div style={{ height:200, borderRadius:20, background:`linear-gradient(135deg,${C.emeraldPale},${C.emeraldLight})`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:80, marginBottom:32 }}>
          {openPost.img}
        </div>
        <p style={{ fontSize:16, color:C.charcoal, lineHeight:1.9, whiteSpace:'pre-line' }}>{openPost.content}</p>
      </div>
    </div>
  )

  return (
    <div>
      <PageHeader
        tag="Health Blog"
        title="Health Insights & Wellness Tips"
        subtitle="Evidence-based articles to help you live a healthier, more informed life."
      />

      <div style={{ maxWidth:1200, margin:'0 auto', padding:'64px 24px' }}>

        {/* Tag Filters */}
        <div style={{ display:'flex', gap:10, flexWrap:'wrap', marginBottom:40 }}>
          {TAGS.map(t => (
            <button key={t} onClick={() => setActiveTag(t)} style={{
              padding:'8px 18px', borderRadius:99,
              border:`2px solid ${activeTag === t ? C.emeraldMed : C.border}`,
              background: activeTag === t ? C.emeraldMed : '#fff',
              color: activeTag === t ? '#fff' : C.charcoal,
              fontSize:13, fontWeight:700, cursor:'pointer',
              transition:'all .2s', fontFamily:"'Nunito',sans-serif",
            }}>
              {t}
            </button>
          ))}
        </div>

        {loading && <p style={{ textAlign:'center', color:C.gray }}>Loading posts…</p>}
        {error && !loading && <p style={{ textAlign:'center', color:'#DC2626' }}>{error}</p>}
        {!loading && !error && filtered.length === 0 && (
          <p style={{ textAlign:'center', color:C.gray }}>No posts in this category yet.</p>
        )}

        {/* Post Grid */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(290px,1fr))', gap:22 }}>
          {filtered.map(post => (
            <div key={post.id} className="card" style={{ overflow:'hidden', cursor:'pointer' }} onClick={() => setOpenPost(post)}>
              <div style={{ height:150, background:`linear-gradient(135deg,${C.emeraldPale},${C.emeraldLight})`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:58 }}>{post.img}</div>
              <div style={{ padding:22 }}>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:10 }}>
                  <span style={{ background:C.emeraldPale, color:C.emerald, fontSize:11, fontWeight:800, padding:'4px 10px', borderRadius:99 }}>{post.tag}</span>
                  <span style={{ fontSize:12, color:C.gray }}>{post.readTime}</span>
                </div>
                <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:18, fontWeight:700, color:C.dark, marginBottom:8, lineHeight:1.3 }}>{post.title}</h3>
                <p style={{ fontSize:14, color:C.gray, lineHeight:1.7, marginBottom:14 }}>{post.excerpt}</p>
                <div style={{ display:'flex', justifyContent:'space-between' }}>
                  <span style={{ fontSize:12, color:C.gray }}>{post.date}</span>
                  <span style={{ fontSize:13, color:C.emerald, fontWeight:700 }}>Read More →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
