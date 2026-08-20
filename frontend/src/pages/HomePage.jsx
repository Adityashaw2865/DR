import { useState, useEffect } from 'react'
import { C } from '../constants.js'
import { SectionTag, Divider, StarRating } from '../components/UI.jsx'
import { api } from '../utils/api.js'

function blogFromApi(p) {
  const words = (p.content || '').split(/\s+/).filter(Boolean).length
  return {
    id: p._id,
    title: p.title,
    excerpt: p.excerpt,
    tag: (p.tags && p.tags[0]) || 'General',
    date: (p.createdAt || '').slice(0, 10),
    readTime: `${Math.max(1, Math.round(words / 200))} min read`,
    img: p.coverImage || '📝',
  }
}

export default function HomePage({ navigate }) {
  const [hoveredService, setHoveredService] = useState(null)
  const [services, setServices]         = useState([])
  const [testimonials, setTestimonials] = useState([])
  const [blogPosts, setBlogPosts]       = useState([])

  useEffect(() => {
    api.get('/services').then(setServices).catch(() => {})
    api.get('/testimonials').then(rows => setTestimonials(rows.map(t => ({
      name: t.patientName, role: '', rating: t.rating, text: t.message,
    })))).catch(() => {})
    api.get('/blog').then(rows => setBlogPosts(rows.map(blogFromApi))).catch(() => {})
  }, [])

  return (
    <div>

      {/* ══ HERO ══════════════════════════════════════════════════════════════ */}
      <section style={{
        minHeight:'92vh', display:'flex', alignItems:'center',
        background:`linear-gradient(160deg,${C.emeraldPale} 0%,#fff 55%,${C.goldLight} 100%)`,
        padding:'80px 24px 60px', position:'relative', overflow:'hidden',
      }}>
        {/* decorative blobs */}
        <div style={{ position:'absolute', top:-120, right:-120, width:500, height:500, borderRadius:'50%', background:`radial-gradient(circle,${C.emeraldLight}70,transparent)`, pointerEvents:'none' }} />
        <div style={{ position:'absolute', bottom:-80, left:-80, width:300, height:300, borderRadius:'50%', background:`radial-gradient(circle,${C.goldLight},transparent)`, pointerEvents:'none' }} />
        <div style={{ position:'absolute', top:'28%', right:'9%', width:12, height:12, borderRadius:'50%', background:C.emeraldMed, animation:'floatY 4s ease-in-out infinite' }} />
        <div style={{ position:'absolute', top:'62%', right:'19%', width:7, height:7, borderRadius:'50%', background:C.gold, animation:'floatY 5s ease-in-out infinite 1s' }} />

        <div style={{ maxWidth:1200, margin:'0 auto', width:'100%', display:'grid', gridTemplateColumns:'1fr 1fr', gap:60, alignItems:'center' }} className="two-col">

          {/* Left copy */}
          <div className="fade-up">
            <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:C.emeraldPale, border:`1px solid ${C.emeraldLight}`, borderRadius:99, padding:'6px 16px', marginBottom:24 }}>
              <div style={{ width:8, height:8, borderRadius:'50%', background:C.emeraldBright, animation:'shimmer 2s infinite' }} />
              <span style={{ fontSize:12, color:C.emerald, fontWeight:700, letterSpacing:1.5, textTransform:'uppercase' }}>Now Accepting New Patients</span>
            </div>
            <h1 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:'clamp(2.4rem,5vw,3.8rem)', fontWeight:700, color:C.dark, lineHeight:1.15, marginBottom:20 }}>
              Your Health,<br />
              <span style={{ color:C.emerald, fontStyle:'italic' }}>Our Highest</span><br />
              Priority
            </h1>
            <p style={{ fontSize:17, color:C.gray, lineHeight:1.85, marginBottom:32, maxWidth:480 }}>
              Experience compassionate, expert general physician care in a setting designed for your comfort, dignity, and lasting health.
            </p>
            <div style={{ display:'flex', gap:14, flexWrap:'wrap' }}>
              <button className="btn-primary" onClick={() => navigate('booking')}>Book an Appointment</button>
              <button className="btn-outline" onClick={() => navigate('team')}>Meet Dr. Subhoneel</button>
            </div>
            <div style={{ display:'flex', gap:28, marginTop:40, flexWrap:'wrap' }}>
              {[['15+','Years Experience'],['5000+','Patients Treated'],['98%','Satisfaction Rate']].map(([num, label]) => (
                <div key={label}>
                  <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:28, fontWeight:700, color:C.emerald }}>{num}</div>
                  <div style={{ fontSize:12, color:C.gray, fontWeight:600 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Doctor card */}
          <div className="fade-up fade-up-d2" style={{ display:'flex', justifyContent:'center' }}>
            <div style={{
              width:360, height:440, borderRadius:28, position:'relative', overflow:'hidden',
              background:`linear-gradient(160deg,${C.emeraldPale},${C.emeraldLight})`,
              border:`1px solid ${C.emeraldLight}`,
              boxShadow:'0 20px 60px rgba(6,78,59,.15)',
              display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'flex-end', padding:24,
            }}>
              <div style={{ position:'absolute', top:16, left:16, right:16, bottom:96, borderRadius:20, background:`linear-gradient(160deg,${C.emeraldLight},${C.emeraldPale})`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:80 }}>
                👨‍⚕️
              </div>
              <div style={{ position:'relative', zIndex:2, background:'#fff', borderRadius:14, padding:'14px 18px', width:'100%', boxShadow:'0 4px 20px rgba(0,0,0,.08)' }}>
                <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:19, fontWeight:700, color:C.dark }}>Dr. Subhoneel</div>
                <div style={{ fontSize:13, color:C.emerald, fontWeight:600 }}>MBBS, MD — General Medicine</div>
                <div style={{ display:'flex', alignItems:'center', gap:6, marginTop:6 }}>
                  <StarRating rating={5} />
                  <span style={{ fontSize:12, color:C.gray }}>4.9 (240 reviews)</span>
                </div>
              </div>
              <div style={{ position:'absolute', top:20, right:18, background:'#fff', borderRadius:10, padding:'7px 12px', boxShadow:'0 4px 16px rgba(0,0,0,.1)', fontSize:11, fontWeight:700, color:C.emerald }}>
                ✅ Same-Day Slots
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ TRUST STRIP ══════════════════════════════════════════════════════ */}
      <section style={{ background:C.emerald, padding:'18px 24px' }}>
        <div style={{ maxWidth:1200, margin:'0 auto', display:'flex', justifyContent:'space-around', flexWrap:'wrap', gap:14 }}>
          {['🏥 Modern Clinic Facilities','🩺 Certified General Physician','📅 Same-Day Appointments','🔒 Confidential Consultations','💬 Compassionate Follow-Up'].map(t => (
            <span key={t} style={{ color:'#fff', fontSize:13, fontWeight:700 }}>{t}</span>
          ))}
        </div>
      </section>

      {/* ══ ABOUT SNIPPET ════════════════════════════════════════════════════ */}
      <section style={{ padding:'96px 24px', maxWidth:1200, margin:'0 auto' }}>
        <div className="two-col">
          <div style={{ borderRadius:24, background:`linear-gradient(135deg,${C.emeraldPale},${C.emeraldLight})`, height:400, display:'flex', alignItems:'center', justifyContent:'center', fontSize:96, boxShadow:'0 12px 40px rgba(6,78,59,.1)' }}>
            🏥
          </div>
          <div className="fade-up">
            <SectionTag>About the Clinic</SectionTag>
            <h2 className="section-title">A Practice Built on Trust and Excellence</h2>
            <Divider />
            <p className="section-sub" style={{ marginBottom:18 }}>Dr. Subhoneel Clinic was founded with a singular purpose — to provide exceptional, personalized healthcare in an environment that respects and uplifts every patient.</p>
            <p className="section-sub" style={{ marginBottom:32 }}>Every patient receives the same caliber of attention, expertise, and compassion — from routine consultations to the management of complex conditions.</p>
            <button className="btn-primary" onClick={() => navigate('about')}>Learn More About Us</button>
          </div>
        </div>
      </section>

      {/* ══ SERVICES ══════════════════════════════════════════════════════════ */}
      <section style={{ background:C.grayLight, padding:'96px 24px' }}>
        <div style={{ maxWidth:1200, margin:'0 auto' }}>
          <div style={{ textAlign:'center', marginBottom:52 }}>
            <SectionTag>Our Services</SectionTag>
            <h2 className="section-title">Comprehensive Care for Every Stage of Life</h2>
            <p className="section-sub" style={{ margin:'0 auto' }}>From acute treatment to long-term wellness planning — the full spectrum of general physician services.</p>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(290px,1fr))', gap:22 }}>
            {services.map((s, i) => (
              <div key={s._id} className="card" style={{ padding:26, cursor:'pointer', border:`2px solid ${hoveredService === i ? C.emeraldMed : C.border}` }}
                onMouseEnter={() => setHoveredService(i)}
                onMouseLeave={() => setHoveredService(null)}>
                <div style={{ width:54, height:54, borderRadius:14, background: hoveredService === i ? `linear-gradient(135deg,${C.emerald},${C.emeraldMed})` : C.emeraldPale, display:'flex', alignItems:'center', justifyContent:'center', fontSize:22, marginBottom:14, transition:'all .3s' }}>
                  {s.icon || '🩺'}
                </div>
                <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:19, fontWeight:700, color:C.dark, marginBottom:8 }}>{s.name}</h3>
                <p style={{ fontSize:14, color:C.gray, lineHeight:1.7 }}>{s.description}</p>
              </div>
            ))}
            {services.length === 0 && (
              <p style={{ color:C.gray, gridColumn:'1/-1', textAlign:'center' }}>Services loading…</p>
            )}
          </div>
          <div style={{ textAlign:'center', marginTop:40 }}>
            <button className="btn-outline" onClick={() => navigate('services')}>View All Services →</button>
          </div>
        </div>
      </section>

      {/* ══ WHY CHOOSE US ════════════════════════════════════════════════════ */}
      <section style={{ padding:'96px 24px', maxWidth:1200, margin:'0 auto' }}>
        <div style={{ textAlign:'center', marginBottom:52 }}>
          <SectionTag>Why Choose Us</SectionTag>
          <h2 className="section-title">Medicine That Puts You First</h2>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))', gap:30 }} className="three-col">
          {[
            ['🎯','Expert Diagnosis','Rigorous evidence-based diagnostics guided by 15+ years of clinical experience.'],
            ['🤝','Patient-Centered','Every decision is made in partnership with you, respecting your values and concerns.'],
            ['🏛️','Premium Facilities','A modern, serene environment equipped with advanced medical technology.'],
            ['🔐','Complete Privacy','Your information is handled with the highest standards of confidentiality.'],
            ['📅','Flexible Scheduling','Morning, afternoon, and same-day slots to fit your lifestyle.'],
            ['💌','Compassionate Follow-Up','Proactive check-ins and care coordination after every visit.'],
          ].map(([icon, title, desc]) => (
            <div key={title} style={{ textAlign:'center', padding:22 }}>
              <div style={{ width:62, height:62, borderRadius:'50%', background:C.emeraldPale, display:'flex', alignItems:'center', justifyContent:'center', fontSize:24, margin:'0 auto 14px' }}>{icon}</div>
              <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:19, fontWeight:700, color:C.dark, marginBottom:7 }}>{title}</h3>
              <p style={{ fontSize:14, color:C.gray, lineHeight:1.7 }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══ DOCTOR PROFILE ════════════════════════════════════════════════════ */}
      <section style={{ background:`linear-gradient(160deg,${C.emeraldPale},#fff)`, padding:'96px 24px' }}>
        <div style={{ maxWidth:1100, margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 2fr', gap:56, alignItems:'center' }} className="two-col">
          <div style={{ borderRadius:24, background:`linear-gradient(160deg,${C.emeraldLight},${C.emeraldPale})`, height:360, display:'flex', alignItems:'center', justifyContent:'center', fontSize:96, boxShadow:'0 12px 40px rgba(6,78,59,.1)' }}>
            👨‍⚕️
          </div>
          <div>
            <SectionTag>Meet the Doctor</SectionTag>
            <h2 className="section-title">Dr. Subhoneel</h2>
            <p style={{ fontSize:16, color:C.emerald, fontWeight:700, marginBottom:4 }}>MBBS, MD — General Medicine</p>
            <p style={{ fontSize:14, color:C.gray, marginBottom:16 }}>15+ Years Clinical Experience · MCI Registered</p>
            <Divider />
            <p className="section-sub" style={{ marginBottom:22 }}>
              Dr. Subhoneel is a highly respected general physician known for his thorough, empathetic approach to patient care. He has dedicated his career to delivering evidence-based medicine with a deeply human touch.
            </p>
            <div style={{ display:'flex', gap:10, flexWrap:'wrap', marginBottom:26 }}>
              {['Preventive Medicine','Chronic Disease Mgmt','Geriatric Care','Family Medicine'].map(t => (
                <span key={t} style={{ background:C.emeraldPale, color:C.emerald, fontSize:12, fontWeight:700, padding:'5px 12px', borderRadius:99 }}>{t}</span>
              ))}
            </div>
            <button className="btn-primary" onClick={() => navigate('team')}>Read Full Profile →</button>
          </div>
        </div>
      </section>

      {/* ══ TESTIMONIALS ══════════════════════════════════════════════════════ */}
      <section style={{ background:C.dark, padding:'96px 24px' }}>
        <div style={{ maxWidth:1100, margin:'0 auto' }}>
          <div style={{ textAlign:'center', marginBottom:52 }}>
            <SectionTag>Patient Stories</SectionTag>
            <h2 className="section-title" style={{ color:'#fff' }}>Words from Our Patients</h2>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(250px,1fr))', gap:22 }}>
            {testimonials.map((t, i) => (
              <div key={i} style={{ background:'rgba(255,255,255,.05)', border:'1px solid rgba(255,255,255,.1)', borderRadius:20, padding:26, transition:'all .3s', cursor:'default' }}
                onMouseEnter={e => { e.currentTarget.style.background='rgba(5,150,105,.14)'; e.currentTarget.style.borderColor=C.emeraldMed }}
                onMouseLeave={e => { e.currentTarget.style.background='rgba(255,255,255,.05)'; e.currentTarget.style.borderColor='rgba(255,255,255,.1)' }}>
                <StarRating rating={t.rating} />
                <p style={{ fontSize:15, color:'rgba(255,255,255,.85)', lineHeight:1.75, margin:'14px 0 18px', fontStyle:'italic' }}>"{t.text}"</p>
                <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:17, fontWeight:700, color:'#fff' }}>{t.name}</div>
              </div>
            ))}
            {testimonials.length === 0 && (
              <p style={{ color:'rgba(255,255,255,.7)', gridColumn:'1/-1', textAlign:'center' }}>No patient stories yet.</p>
            )}
          </div>
        </div>
      </section>

      {/* ══ BOOKING CTA ═══════════════════════════════════════════════════════ */}
      <section style={{ background:`linear-gradient(135deg,${C.emerald},${C.emeraldMed})`, padding:'80px 24px', textAlign:'center' }}>
        <div style={{ maxWidth:600, margin:'0 auto' }}>
          <div style={{ fontSize:40, marginBottom:14 }}>📅</div>
          <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:'clamp(1.8rem,4vw,2.6rem)', fontWeight:700, color:'#fff', marginBottom:14 }}>
            Ready to Take the First Step Toward Better Health?
          </h2>
          <p style={{ fontSize:16, color:'rgba(255,255,255,.85)', marginBottom:30, lineHeight:1.7 }}>
            Book your appointment in under 2 minutes. Same-day slots available.
          </p>
          <button onClick={() => navigate('booking')} style={{ background:'#fff', color:C.emerald, border:'none', borderRadius:10, padding:'14px 36px', fontSize:16, fontWeight:800, cursor:'pointer', fontFamily:"'Nunito',sans-serif", boxShadow:'0 6px 24px rgba(0,0,0,.18)', transition:'all .3s' }}
            onMouseEnter={e => { e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 10px 30px rgba(0,0,0,.24)' }}
            onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='0 6px 24px rgba(0,0,0,.18)' }}>
            Book an Appointment Now →
          </button>
        </div>
      </section>

      {/* ══ BLOG PREVIEW ══════════════════════════════════════════════════════ */}
      <section style={{ padding:'96px 24px', background:C.grayLight }}>
        <div style={{ maxWidth:1200, margin:'0 auto' }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:48, flexWrap:'wrap', gap:16 }}>
            <div>
              <SectionTag>Health Insights</SectionTag>
              <h2 className="section-title">Latest from the Blog</h2>
            </div>
            <button className="btn-outline" onClick={() => navigate('blog')}>Visit Our Blog →</button>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(290px,1fr))', gap:22 }}>
            {blogPosts.slice(0,3).map(post => (
              <div key={post.id} className="card" style={{ overflow:'hidden', cursor:'pointer' }} onClick={() => navigate('blog')}>
                <div style={{ height:150, background:`linear-gradient(135deg,${C.emeraldPale},${C.emeraldLight})`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:60 }}>{post.img}</div>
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
      </section>

      {/* ══ CONTACT STRIP ════════════════════════════════════════════════════ */}
      <section style={{ padding:'80px 24px', maxWidth:1200, margin:'0 auto' }}>
        <div className="two-col">
          <div style={{ borderRadius:20, background:`linear-gradient(135deg,${C.emeraldPale},${C.emeraldLight})`, height:280, display:'flex', alignItems:'center', justifyContent:'center', fontSize:80 }}>🗺️</div>
          <div>
            <SectionTag>Find Us</SectionTag>
            <h2 className="section-title">Visit the Clinic</h2>
            <Divider />
            {[['📍','123 Medical Lane, Kolkata, West Bengal 700001'],['📞','+91 98765 43210'],['✉️','info@drsubhoneelclinic.com'],['🕐','Mon – Sat: 9:00 AM – 6:00 PM']].map(([icon, text]) => (
              <div key={text} style={{ display:'flex', gap:12, marginBottom:12, fontSize:15, color:C.charcoal, alignItems:'center' }}>
                <span style={{ fontSize:18 }}>{icon}</span><span>{text}</span>
              </div>
            ))}
            <button className="btn-primary" style={{ marginTop:18 }} onClick={() => navigate('contact')}>Get in Touch</button>
          </div>
        </div>
      </section>

    </div>
  )
}