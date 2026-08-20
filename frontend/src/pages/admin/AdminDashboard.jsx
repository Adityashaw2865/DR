import { useState, useEffect } from 'react'
import { api } from '../../utils/api.js'

const StatCard = ({ icon, label, value, sub, color }) => (
  <div style={{ background: '#fff', borderRadius: 16, padding: '22px 24px', border: '1px solid #E2E8F0', boxShadow: '0 2px 12px rgba(0,0,0,.05)' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div>
        <p style={{ fontSize: 13, color: '#64748B', fontWeight: 700, marginBottom: 8, textTransform: 'uppercase', letterSpacing: .5 }}>{label}</p>
        <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '2rem', fontWeight: 700, color: '#0B1120', marginBottom: 4 }}>{value}</h3>
        <p style={{ fontSize: 13, color: color || '#059669', fontWeight: 600 }}>{sub}</p>
      </div>
      <div style={{ width: 48, height: 48, borderRadius: 12, background: '#ECFDF5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>{icon}</div>
    </div>
  </div>
)

const STATUS_COLOR = { Confirmed: '#059669', Pending: '#D97706', Cancelled: '#DC2626', Completed: '#7C3AED' }
const STATUS_BG    = { Confirmed: '#ECFDF5', Pending: '#FFFBEB', Cancelled: '#FEF2F2', Completed: '#F5F3FF' }
const toTitle = s => s ? s[0].toUpperCase() + s.slice(1) : s

export default function AdminDashboard({ setActivePage }) {
  const [appointments, setAppointments] = useState([])
  const [blogPosts, setBlogPosts]       = useState([])
  const [contacts, setContacts]         = useState([])
  const [loading, setLoading]           = useState(true)
  const [error, setError]               = useState('')

  useEffect(() => {
    (async () => {
      try {
        const [appts, blogs, msgs] = await Promise.all([
          api.get('/appointments'),
          api.get('/blog/admin/all'),
          api.get('/contacts'),
        ])
        setAppointments(appts)
        setBlogPosts(blogs)
        setContacts(msgs)
      } catch (err) {
        setError(err.message || 'Failed to load dashboard data')
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  if (loading) return <div style={{ padding: 40, textAlign: 'center', color: '#64748B' }}>Loading dashboard…</div>

  const totalAppointments = appointments.length
  const pending    = appointments.filter(a => a.status === 'pending').length
  const confirmed  = appointments.filter(a => a.status === 'confirmed').length
  const draftBlogs = blogPosts.filter(b => !b.published).length
  const unreadMsgs = contacts.filter(c => !c.read).length

  // Unique patients by email
  const uniquePatients = new Set(appointments.map(a => a.email)).size

  const recentAppointments = [...appointments]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5)

  return (
    <div>
      {error && (
        <div style={{ background:'#FEF2F2', border:'1px solid #FECACA', borderRadius:10, padding:'10px 14px', fontSize:13, color:'#DC2626', marginBottom:16, fontWeight:600 }}>
          ⚠️ {error}
        </div>
      )}

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 20, marginBottom: 32 }}>
        <StatCard icon="📅" label="Total Appointments" value={totalAppointments} sub="All time" />
        <StatCard icon="⏳" label="Pending"            value={pending}   sub="Needs review" color="#D97706" />
        <StatCard icon="✅" label="Confirmed"          value={confirmed} sub="Upcoming" />
        <StatCard icon="👥" label="Unique Patients"    value={uniquePatients} sub="By email" />
        <StatCard icon="📝" label="Blog Posts"         value={blogPosts.length} sub={`${draftBlogs} drafts`} color="#7C3AED" />
        <StatCard icon="✉️" label="New Messages"       value={unreadMsgs} sub="Unread" color="#D97706" />
      </div>

      {/* Recent Appointments */}
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E2E8F0', overflow: 'hidden', marginBottom: 28 }}>
        <div style={{ padding: '18px 24px', borderBottom: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.2rem', fontWeight: 700, color: '#0B1120' }}>Recent Appointments</h3>
          <button onClick={() => setActivePage('appointments')} style={{ fontSize: 13, color: '#059669', fontWeight: 700, background: 'none', border: 'none', cursor: 'pointer', fontFamily: "'Nunito',sans-serif" }}>View All →</button>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr style={{ background: '#F8FAFC' }}>
                {['Patient','Service','Date','Time','Status'].map(h => (
                  <th key={h} style={{ padding: '12px 20px', textAlign: 'left', fontSize: 12, fontWeight: 800, color: '#64748B', letterSpacing: .5, textTransform: 'uppercase' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentAppointments.map((a) => (
                <tr key={a._id} style={{ borderBottom: '1px solid #F1F5F9' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#F8FAFC'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <td style={{ padding: '14px 20px', fontWeight: 700, color: '#0B1120' }}>{a.name}</td>
                  <td style={{ padding: '14px 20px', color: '#64748B' }}>{a.service}</td>
                  <td style={{ padding: '14px 20px', color: '#64748B' }}>{a.preferredDate}</td>
                  <td style={{ padding: '14px 20px', color: '#64748B' }}>{a.preferredTime}</td>
                  <td style={{ padding: '14px 20px' }}>
                    <span style={{ background: STATUS_BG[toTitle(a.status)], color: STATUS_COLOR[toTitle(a.status)], padding: '4px 12px', borderRadius: 99, fontSize: 12, fontWeight: 700 }}>{toTitle(a.status)}</span>
                  </td>
                </tr>
              ))}
              {recentAppointments.length === 0 && (
                <tr><td colSpan={5} style={{ padding: '32px', textAlign: 'center', color: '#64748B' }}>No appointments yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E2E8F0', padding: '18px 24px' }}>
        <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.2rem', fontWeight: 700, color: '#0B1120', marginBottom: 16 }}>Quick Actions</h3>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          {[['📅','View Appointments','appointments'],['📝','Add Blog Post','blog'],['🩺','Manage Services','services'],['⭐','Review Testimonials','testimonials'],['✉️','Read Messages','contacts']].map(([icon, label, page]) => (
            <button key={label} onClick={() => setActivePage(page)} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 18px', borderRadius: 10, background: '#ECFDF5', border: '1.5px solid #D1FAE5', color: '#064E3B', fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: "'Nunito',sans-serif", transition: 'all .2s' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#064E3B'; e.currentTarget.style.color = '#fff' }}
              onMouseLeave={e => { e.currentTarget.style.background = '#ECFDF5'; e.currentTarget.style.color = '#064E3B' }}>
              <span>{icon}</span>{label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
