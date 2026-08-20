import { useState } from 'react'
import { C } from '../constants.js'
import { Divider, PageHeader } from '../components/UI.jsx'
import { api } from '../utils/api.js'

export default function ContactPage() {
  const [form, setForm] = useState({ name:'', email:'', phone:'', subject:'', message:'' })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))
  const canSend        = form.name && form.email && form.message

  const handleSend = async () => {
    if (!canSend) return
    setSending(true)
    setError('')
    try {
      await api.post('/contacts', {
        name: form.name,
        email: form.email,
        phone: form.phone,
        subject: form.subject || 'General Inquiry',
        message: form.message,
      })
      setSent(true)
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <div>
      <PageHeader
        tag="Contact"
        title="Get in Touch"
        subtitle="We're here to help. Reach out with any question, concern, or appointment request."
      />

      <div style={{ maxWidth:1100, margin:'0 auto', padding:'64px 24px 80px', display:'grid', gridTemplateColumns:'1fr 1.6fr', gap:52, alignItems:'start' }} className="two-col">

        {/* ── Clinic Info ── */}
        <div>
          <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:'1.8rem', fontWeight:700, color:C.dark, marginBottom:8 }}>Clinic Information</h2>
          <Divider />
          {[
            ['📍','Address','123 Medical Lane, Kolkata, West Bengal 700001'],
            ['📞','Phone','+91 98765 43210'],
            ['✉️','Email','info@drsubhoneelclinic.com'],
            ['🕐','Hours','Monday – Saturday: 9:00 AM – 6:00 PM\nSunday: Closed'],
          ].map(([icon, label, val]) => (
            <div key={label} style={{ display:'flex', gap:14, marginBottom:22 }}>
              <div style={{ width:42, height:42, borderRadius:12, background:C.emeraldPale, display:'flex', alignItems:'center', justifyContent:'center', fontSize:17, flexShrink:0 }}>{icon}</div>
              <div>
                <div style={{ fontSize:11, color:C.emerald, fontWeight:800, letterSpacing:1, textTransform:'uppercase', marginBottom:4 }}>{label}</div>
                <div style={{ fontSize:14, color:C.charcoal, lineHeight:1.6, whiteSpace:'pre-line' }}>{val}</div>
              </div>
            </div>
          ))}
          <div style={{ background:C.emeraldPale, borderRadius:14, padding:18 }}>
            <div style={{ fontSize:12, color:C.emerald, fontWeight:800, letterSpacing:1, textTransform:'uppercase', marginBottom:7 }}>🚨 Emergency</div>
            <p style={{ fontSize:14, color:C.charcoal, lineHeight:1.6 }}>
              For medical emergencies, please call <strong>+91 98765 43210</strong> or visit the nearest emergency department immediately.
            </p>
          </div>
        </div>

        {/* ── Contact Form ── */}
        <div className="card" style={{ padding:'32px 28px' }}>
          {sent ? (
            <div style={{ textAlign:'center', padding:'28px 0' }}>
              <div style={{ fontSize:44, marginBottom:14 }}>✉️</div>
              <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:'1.5rem', fontWeight:700, color:C.dark, marginBottom:8 }}>Message Sent!</h3>
              <p style={{ color:C.gray, lineHeight:1.7 }}>Thank you for reaching out. We'll get back to you within one business day.</p>
              <button className="btn-outline" style={{ marginTop:20 }} onClick={() => setSent(false)}>Send Another Message</button>
            </div>
          ) : (
            <>
              <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:22, fontWeight:700, color:C.dark, marginBottom:22 }}>Send Us a Message</h3>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
                {[
                  ['Full Name','name','text','Your full name'],
                  ['Email Address','email','email','your@email.com'],
                  ['Phone Number','phone','tel','+91 XXXXX XXXXX'],
                  ['Subject','subject','text','How can we help?'],
                ].map(([label, field, type, ph]) => (
                  <div key={field}>
                    <label style={{ display:'block', fontSize:13, fontWeight:700, color:C.charcoal, marginBottom:7 }}>{label}</label>
                    <input type={type} value={form[field]} placeholder={ph} onChange={e => set(field, e.target.value)}
                      style={{ width:'100%', padding:'12px 13px', borderRadius:10, border:`1.5px solid ${C.border}`, fontSize:15 }} />
                  </div>
                ))}
                <div style={{ gridColumn:'span 2' }}>
                  <label style={{ display:'block', fontSize:13, fontWeight:700, color:C.charcoal, marginBottom:7 }}>Message</label>
                  <textarea value={form.message} placeholder="Write your message here…" rows={5} onChange={e => set('message', e.target.value)}
                    style={{ width:'100%', padding:'12px 13px', borderRadius:10, border:`1.5px solid ${C.border}`, fontSize:15, resize:'vertical' }} />
                </div>
              </div>
              {error && (
                <div style={{ background:'#FEF2F2', border:'1px solid #FECACA', borderRadius:10, padding:'10px 14px', fontSize:13, color:'#DC2626', marginTop:16, fontWeight:600 }}>
                  ⚠️ {error}
                </div>
              )}
              <button className="btn-primary" style={{ width:'100%', marginTop:18, opacity: (canSend && !sending) ? 1 : .5 }} disabled={sending} onClick={handleSend}>
                {sending ? 'Sending…' : 'Send Message →'}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}