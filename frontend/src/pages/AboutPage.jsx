import { C } from '../constants.js'
import { SectionTag, Divider, PageHeader } from '../components/UI.jsx'

export default function AboutPage({ navigate }) {
  return (
    <div>
      <PageHeader
        tag="About Us"
        title="A Legacy of Compassionate Care"
        subtitle="For over 15 years, Dr. Subhoneel Clinic has been a trusted name in general physician care across Kolkata."
      />

      <div style={{ maxWidth:1100, margin:'0 auto', padding:'80px 24px' }}>

        {/* Mission */}
        <div className="two-col" style={{ marginBottom:80 }}>
          <div>
            <SectionTag>Our Mission</SectionTag>
            <h2 className="section-title">Healthcare With Dignity and Excellence</h2>
            <Divider />
            <p className="section-sub" style={{ marginBottom:16 }}>Our mission is to deliver world-class general physician care that is accessible, compassionate, and centered entirely around the patient's wellbeing and autonomy.</p>
            <p className="section-sub">We measure success not just in diagnoses and prescriptions, but in restored confidence, healthier lives, and patients who feel genuinely heard.</p>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
            {[['❤️','Compassion First'],['🔬','Evidence-Based'],['🤝','Patient Partnership'],['🌿','Holistic Wellness']].map(([icon, val]) => (
              <div key={val} className="card" style={{ padding:22, textAlign:'center' }}>
                <div style={{ fontSize:30, marginBottom:10 }}>{icon}</div>
                <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:16, fontWeight:700, color:C.dark }}>{val}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Core Values */}
        <div style={{ background:C.grayLight, borderRadius:24, padding:'52px 36px', marginBottom:80 }}>
          <div style={{ textAlign:'center', marginBottom:40 }}>
            <SectionTag>Core Values</SectionTag>
            <h2 className="section-title">The Principles That Guide Our Practice</h2>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(210px,1fr))', gap:28 }}>
            {[
              ['Integrity','We practice medicine with complete honesty and transparency, always acting in the patient\'s best interest.'],
              ['Excellence','We pursue continuous improvement in clinical knowledge, facilities, and patient experience.'],
              ['Empathy','We treat every patient as a whole person, not just a set of symptoms.'],
              ['Innovation','We integrate the latest evidence-based practices and diagnostics into our clinical workflow.'],
            ].map(([title, desc]) => (
              <div key={title} style={{ textAlign:'center' }}>
                <div style={{ width:48, height:48, borderRadius:'50%', background:C.emeraldPale, margin:'0 auto 14px', display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <div style={{ width:18, height:18, borderRadius:'50%', background:C.emerald }} />
                </div>
                <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:19, fontWeight:700, color:C.dark, marginBottom:8 }}>{title}</h3>
                <p style={{ fontSize:14, color:C.gray, lineHeight:1.7 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div style={{ marginBottom:64 }}>
          <div style={{ textAlign:'center', marginBottom:40 }}>
            <SectionTag>Our Journey</SectionTag>
            <h2 className="section-title">Milestones of Growth</h2>
          </div>
          <div style={{ position:'relative' }}>
            <div style={{ position:'absolute', left:'50%', top:0, bottom:0, width:2, background:C.emeraldLight, transform:'translateX(-50%)' }} />
            {[
              ['2009','Clinic Founded','Dr. Subhoneel established the clinic with a commitment to exceptional patient care.'],
              ['2013','1,000 Patients','Reached our first 1,000 registered patients and expanded clinic facilities.'],
              ['2018','Advanced Diagnostics','Introduced on-site diagnostic services and expanded the clinical team.'],
              ['2023','Digital Expansion','Launched online appointment booking and digital health records for seamless care.'],
            ].map(([year, title, desc], i) => (
              <div key={year} style={{ display:'flex', justifyContent: i % 2 === 0 ? 'flex-start' : 'flex-end', marginBottom:30, position:'relative' }}>
                <div style={{ width:'45%', background:'#fff', border:`1px solid ${C.border}`, borderRadius:16, padding:'18px 22px', boxShadow:'0 2px 12px rgba(0,0,0,.06)' }}>
                  <div style={{ fontSize:13, color:C.emerald, fontWeight:800, marginBottom:6 }}>{year}</div>
                  <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:18, fontWeight:700, color:C.dark, marginBottom:6 }}>{title}</div>
                  <div style={{ fontSize:14, color:C.gray, lineHeight:1.6 }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ textAlign:'center' }}>
          <button className="btn-primary" onClick={() => navigate('booking')}>Book Your Appointment</button>
        </div>
      </div>
    </div>
  )
}
