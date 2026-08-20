import { C } from '../constants.js'
import { SectionTag, Divider, StarRating, PageHeader } from '../components/UI.jsx'

export default function TeamPage({ navigate }) {
  return (
    <div>
      <PageHeader
        tag="Our Team"
        title="The People Behind Your Care"
        subtitle="Our team brings together expertise, compassion, and a shared commitment to your health and comfort."
      />

      <div style={{ maxWidth:1100, margin:'0 auto', padding:'80px 24px' }}>

        {/* Lead Doctor */}
        <div style={{
          background:`linear-gradient(135deg,${C.emeraldPale},#fff)`,
          borderRadius:28, padding:'44px 36px', marginBottom:64,
          border:`1px solid ${C.emeraldLight}`,
          display:'grid', gridTemplateColumns:'260px 1fr', gap:44, alignItems:'start',
        }} className="two-col">
          <div>
            <div style={{ borderRadius:20, background:`linear-gradient(160deg,${C.emeraldLight},${C.emeraldPale})`, height:260, display:'flex', alignItems:'center', justifyContent:'center', fontSize:80, marginBottom:14 }}>👨‍⚕️</div>
            <div style={{ background:'#fff', borderRadius:12, padding:14, boxShadow:'0 2px 12px rgba(0,0,0,.06)' }}>
              <StarRating rating={5} />
              <p style={{ fontSize:13, color:C.gray, marginTop:6 }}>4.9 / 5 · 240 Reviews</p>
            </div>
          </div>
          <div>
            <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:'clamp(1.8rem,4vw,2.6rem)', fontWeight:700, color:C.dark, marginBottom:4 }}>Dr. Subhoneel</h2>
            <p style={{ fontSize:15, color:C.emerald, fontWeight:700, marginBottom:4 }}>MBBS, MD — General Medicine</p>
            <p style={{ fontSize:13, color:C.gray, marginBottom:18 }}>Founder & Chief Physician · 15+ Years Experience</p>
            <Divider />
            <p style={{ fontSize:15, color:C.charcoal, lineHeight:1.8, marginBottom:16 }}>
              Dr. Subhoneel completed his MBBS from a leading medical college and pursued his MD in General Medicine with a specialization in internal medicine and chronic disease management. Over 15 years he has built a reputation for thorough diagnostics, empathetic communication, and transformative patient outcomes.
            </p>
            <p style={{ fontSize:15, color:C.charcoal, lineHeight:1.8, marginBottom:22 }}>
              He is a registered member of the Medical Council of West Bengal and participates actively in continuing medical education to stay aligned with the latest clinical evidence.
            </p>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:22 }}>
              {[
                ['Education','MBBS · MD General Medicine'],
                ['Registration','MCI Registered · MCWB Member'],
                ['Languages','Bengali, Hindi, English'],
                ['Specializations','Preventive Care · Chronic Disease'],
              ].map(([k, v]) => (
                <div key={k} style={{ background:'#fff', borderRadius:10, padding:12, border:`1px solid ${C.border}` }}>
                  <div style={{ fontSize:10, color:C.emerald, fontWeight:800, letterSpacing:1, textTransform:'uppercase' }}>{k}</div>
                  <div style={{ fontSize:13, color:C.charcoal, marginTop:4, fontWeight:600 }}>{v}</div>
                </div>
              ))}
            </div>
            <button className="btn-primary" onClick={() => navigate('booking')}>Schedule with Dr. Subhoneel</button>
          </div>
        </div>

        {/* Support Staff */}
        <h2 className="section-title" style={{ marginBottom:28 }}>Supporting Clinical Team</h2>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(210px,1fr))', gap:22 }}>
          {[
            ['👩‍⚕️','Priya Mondal','Senior Nurse','8 Years Experience'],
            ['🧑‍⚕️','Ravi Saha','Clinical Assistant','5 Years Experience'],
            ['👩‍💼','Sneha Das','Patient Coordinator','4 Years Experience'],
            ['👨‍💼','Arun Roy','Front Desk Manager','6 Years Experience'],
          ].map(([icon, name, role, exp]) => (
            <div key={name} className="card" style={{ padding:22, textAlign:'center' }}>
              <div style={{ fontSize:44, marginBottom:10 }}>{icon}</div>
              <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:17, fontWeight:700, color:C.dark }}>{name}</h3>
              <p style={{ fontSize:13, color:C.emerald, fontWeight:700, marginBottom:4 }}>{role}</p>
              <p style={{ fontSize:12, color:C.gray }}>{exp}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
