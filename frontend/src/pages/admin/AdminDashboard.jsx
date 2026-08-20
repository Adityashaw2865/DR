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

export default function AdminDashboard({ setActivePage }) {
  const recentAppointments = [
    { name: 'Priya Sharma',   service: 'General Consultation', date: '20 Mar 2025', time: '10:00 AM', status: 'Confirmed' },
    { name: 'Rahul Bose',     service: 'Preventive Check-Up',  date: '20 Mar 2025', time: '11:30 AM', status: 'Pending' },
    { name: 'Ananya Dutta',   service: 'Chronic Disease Mgmt', date: '21 Mar 2025', time: '9:00 AM',  status: 'Confirmed' },
    { name: 'Mohan Roy',      service: 'Acute Illness',        date: '21 Mar 2025', time: '2:30 PM',  status: 'Pending' },
    { name: 'Sneha Ghosh',    service: 'Health Screening',     date: '22 Mar 2025', time: '3:00 PM',  status: 'Cancelled' },
  ]

  const STATUS_COLOR = { Confirmed: '#059669', Pending: '#D97706', Cancelled: '#DC2626' }
  const STATUS_BG    = { Confirmed: '#ECFDF5', Pending: '#FFFBEB', Cancelled: '#FEF2F2' }

  return (
    <div>
      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 20, marginBottom: 32 }}>
        <StatCard icon="📅" label="Total Appointments" value="128"  sub="↑ 12 this week" />
        <StatCard icon="⏳" label="Pending"            value="14"   sub="Needs review" color="#D97706" />
        <StatCard icon="✅" label="Confirmed"          value="98"   sub="This month" />
        <StatCard icon="👥" label="Total Patients"     value="5,240" sub="↑ 48 this month" />
        <StatCard icon="📝" label="Blog Posts"         value="12"   sub="3 drafts" color="#7C3AED" />
        <StatCard icon="✉️"  label="New Messages"       value="7"    sub="Unread" color="#D97706" />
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
              {recentAppointments.map((a, i) => (
                <tr key={i} style={{ borderBottom: '1px solid #F1F5F9' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#F8FAFC'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <td style={{ padding: '14px 20px', fontWeight: 700, color: '#0B1120' }}>{a.name}</td>
                  <td style={{ padding: '14px 20px', color: '#64748B' }}>{a.service}</td>
                  <td style={{ padding: '14px 20px', color: '#64748B' }}>{a.date}</td>
                  <td style={{ padding: '14px 20px', color: '#64748B' }}>{a.time}</td>
                  <td style={{ padding: '14px 20px' }}>
                    <span style={{ background: STATUS_BG[a.status], color: STATUS_COLOR[a.status], padding: '4px 12px', borderRadius: 99, fontSize: 12, fontWeight: 700 }}>{a.status}</span>
                  </td>
                </tr>
              ))}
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
