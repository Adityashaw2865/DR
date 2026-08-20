import { useState, useEffect } from 'react'
import { C, TIME_SLOTS } from '../constants.js'
import { PageHeader } from '../components/UI.jsx'
import { api } from '../utils/api.js'

const STEP_LABELS = ['Select Service','Choose Time','Your Details','Confirm']

export default function BookingPage({ navigate }) {
  const [step, setStep]         = useState(1)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError]       = useState('')
  const [form, setForm]         = useState({ service:'', date:'', time:'', name:'', age:'', phone:'', email:'', symptoms:'' })

  const [services, setServices]           = useState([])
  const [servicesLoading, setServicesLoading] = useState(true)
  const [servicesError, setServicesError]  = useState('')

  useEffect(() => {
    (async () => {
      try {
        const rows = await api.get('/services')
        setServices(rows)
      } catch (err) {
        setServicesError(err.message || 'Failed to load services')
      } finally {
        setServicesLoading(false)
      }
    })()
  }, [])

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const canNext = () => {
    if (step === 1) return !!form.service
    if (step === 2) return !!(form.date && form.time)
    if (step === 3) return !!(form.name && form.phone && form.email)
    return true
  }

  const handleConfirm = async () => {
    setSubmitting(true)
    setError('')
    try {
      await api.post('/appointments', {
        name: form.name,
        email: form.email,
        phone: form.phone,
        service: form.service,
        preferredDate: form.date,
        preferredTime: form.time,
        message: form.symptoms || '',
      })
      setSubmitted(true)
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) return (
    <div style={{ minHeight:'70vh', display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
      <div style={{ textAlign:'center', maxWidth:480 }}>
        <div style={{ width:88, height:88, borderRadius:'50%', background:C.emeraldPale, margin:'0 auto 22px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:38 }}>✅</div>
        <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:'2rem', fontWeight:700, color:C.dark, marginBottom:12 }}>Appointment Confirmed!</h2>
        <p style={{ fontSize:16, color:C.gray, lineHeight:1.7, marginBottom:8 }}>Thank you, <strong>{form.name}</strong>. Your appointment has been booked.</p>
        <p style={{ fontSize:15, color:C.gray, marginBottom:6 }}>📅 {form.date} at {form.time}</p>
        <p style={{ fontSize:15, color:C.gray, marginBottom:28 }}>A confirmation has been sent to <strong>{form.email}</strong>.</p>
        <button className="btn-primary" onClick={() => navigate('home')}>Back to Home</button>
      </div>
    </div>
  )

  return (
    <div>
      <PageHeader tag="Appointments" title="Book Your Consultation" subtitle="Secure your appointment in under 2 minutes. Same-day slots available." />

      <div style={{ maxWidth:660, margin:'0 auto', padding:'48px 24px 80px' }}>

        {/* Step Indicator */}
        <div style={{ display:'flex', justifyContent:'center', alignItems:'center', gap:6, marginBottom:36, flexWrap:'wrap' }}>
          {STEP_LABELS.map((label, i) => {
            const n = i + 1, active = step === n, done = step > n
            return (
              <div key={n} style={{ display:'flex', alignItems:'center', gap:6 }}>
                <div style={{ display:'flex', alignItems:'center', gap:6 }}>
                  <div style={{ width:30, height:30, borderRadius:'50%', background: done ? C.emeraldMed : active ? C.emerald : C.border, color: (done || active) ? '#fff' : C.gray, display:'flex', alignItems:'center', justifyContent:'center', fontSize:13, fontWeight:700, transition:'all .3s' }}>
                    {done ? '✓' : n}
                  </div>
                  <span style={{ fontSize:12, fontWeight:700, color: active ? C.emerald : done ? C.emeraldMed : C.gray }}>{label}</span>
                </div>
                {i < 3 && <div style={{ width:20, height:2, background: done ? C.emeraldMed : C.border, transition:'all .3s' }} />}
              </div>
            )
          })}
        </div>

        <div className="card" style={{ padding:'32px 28px' }}>

          {/* ── Step 1: Service ── */}
          {step === 1 && (
            <div>
              <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:22, fontWeight:700, color:C.dark, marginBottom:18 }}>Select a Service</h3>

              {servicesLoading && <p style={{ color:C.gray, fontSize:14 }}>Loading services…</p>}
              {servicesError && !servicesLoading && <p style={{ color:'#DC2626', fontSize:14 }}>{servicesError}</p>}
              {!servicesLoading && !servicesError && services.length === 0 && (
                <p style={{ color:C.gray, fontSize:14 }}>No services available right now. Please check back soon.</p>
              )}

              <div style={{ display:'grid', gap:10 }}>
                {services.map(s => (
                  <div key={s._id} onClick={() => set('service', s.name)} style={{ display:'flex', alignItems:'center', gap:13, padding:'14px 16px', borderRadius:12, border:`2px solid ${form.service === s.name ? C.emeraldMed : C.border}`, background: form.service === s.name ? C.emeraldPale : '#fff', cursor:'pointer', transition:'all .2s' }}>
                    <div style={{ fontSize:20, flexShrink:0 }}>{s.icon || '🩺'}</div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontWeight:700, color:C.dark, fontSize:14 }}>{s.name}</div>
                      {s.description && (
                        <div style={{ fontSize:12, color:C.gray, marginTop:2 }}>{s.description.slice(0,58)}…</div>
                      )}
                    </div>
                    {form.service === s.name && <div style={{ color:C.emeraldMed, fontSize:18, flexShrink:0 }}>✓</div>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── Step 2: Date & Time ── */}
          {step === 2 && (
            <div>
              <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:22, fontWeight:700, color:C.dark, marginBottom:18 }}>Choose Date & Time</h3>
              <div style={{ marginBottom:22 }}>
                <label style={{ display:'block', fontSize:13, fontWeight:700, color:C.charcoal, marginBottom:8 }}>Preferred Date</label>
                <input type="date" value={form.date} min={new Date().toISOString().split('T')[0]} onChange={e => set('date', e.target.value)}
                  style={{ width:'100%', padding:'12px 14px', borderRadius:10, border:`1.5px solid ${C.border}`, fontSize:15 }} />
              </div>
              <label style={{ display:'block', fontSize:13, fontWeight:700, color:C.charcoal, marginBottom:10 }}>Available Time Slots</label>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:8 }}>
                {TIME_SLOTS.map(slot => (
                  <div key={slot} onClick={() => set('time', slot)} style={{ padding:'10px 6px', borderRadius:10, border:`2px solid ${form.time === slot ? C.emeraldMed : C.border}`, background: form.time === slot ? C.emeraldPale : '#fff', textAlign:'center', cursor:'pointer', fontSize:13, fontWeight:700, color: form.time === slot ? C.emerald : C.charcoal, transition:'all .2s' }}>
                    {slot}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── Step 3: Patient Details ── */}
          {step === 3 && (
            <div>
              <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:22, fontWeight:700, color:C.dark, marginBottom:18 }}>Your Details</h3>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
                {[
                  ['Full Name *','name','text','Your full name', true],
                  ['Age','age','number','Your age', false],
                  ['Phone Number *','phone','tel','+91 XXXXX XXXXX', false],
                  ['Email Address *','email','email','your@email.com', true],
                ].map(([label, field, type, ph, full]) => (
                  <div key={field} style={full ? { gridColumn:'span 2' } : {}}>
                    <label style={{ display:'block', fontSize:13, fontWeight:700, color:C.charcoal, marginBottom:7 }}>{label}</label>
                    <input type={type} value={form[field]} placeholder={ph} onChange={e => set(field, e.target.value)}
                      style={{ width:'100%', padding:'12px 13px', borderRadius:10, border:`1.5px solid ${C.border}`, fontSize:15 }} />
                  </div>
                ))}
                <div style={{ gridColumn:'span 2' }}>
                  <label style={{ display:'block', fontSize:13, fontWeight:700, color:C.charcoal, marginBottom:7 }}>Brief Reason / Symptoms (optional)</label>
                  <textarea value={form.symptoms} placeholder="Describe your main concern or symptoms…" rows={4} onChange={e => set('symptoms', e.target.value)}
                    style={{ width:'100%', padding:'12px 13px', borderRadius:10, border:`1.5px solid ${C.border}`, fontSize:15, resize:'vertical' }} />
                </div>
              </div>
            </div>
          )}

          {/* ── Step 4: Confirm ── */}
          {step === 4 && (
            <div>
              <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:22, fontWeight:700, color:C.dark, marginBottom:18 }}>Confirm Your Appointment</h3>
              <div style={{ background:C.emeraldPale, borderRadius:14, padding:22, marginBottom:18 }}>
                {[
                  ['Service', form.service],
                  ['Date', form.date],
                  ['Time', form.time],
                  ['Patient Name', form.name],
                  ['Age', form.age || 'Not provided'],
                  ['Phone', form.phone],
                  ['Email', form.email],
                  ['Symptoms', form.symptoms || 'None provided'],
                ].map(([k, v]) => (
                  <div key={k} style={{ display:'flex', justifyContent:'space-between', padding:'9px 0', borderBottom:`1px solid ${C.emeraldLight}`, fontSize:14 }}>
                    <span style={{ fontWeight:700, color:C.emerald }}>{k}</span>
                    <span style={{ color:C.charcoal, maxWidth:'58%', textAlign:'right' }}>{v}</span>
                  </div>
                ))}
              </div>
              {error && (
                <div style={{ background:'#FEF2F2', border:'1px solid #FECACA', borderRadius:10, padding:'10px 14px', fontSize:13, color:'#DC2626', marginBottom:16, fontWeight:600 }}>
                  ⚠️ {error}
                </div>
              )}
              <p style={{ fontSize:13, color:C.gray }}>
                By confirming, you agree to our cancellation policy. A confirmation email will be sent to <strong>{form.email}</strong>.
              </p>
            </div>
          )}

          {/* Navigation Buttons */}
          <div style={{ display:'flex', justifyContent:'space-between', marginTop:28, gap:12 }}>
            {step > 1
              ? <button className="btn-outline" onClick={() => setStep(s => s - 1)} disabled={submitting}>← Back</button>
              : <div />
            }
            {step < 4
              ? <button className="btn-primary" onClick={() => canNext() && setStep(s => s + 1)} style={{ opacity: canNext() ? 1 : .5 }}>Continue →</button>
              : <button className="btn-primary" onClick={handleConfirm} disabled={submitting} style={{ opacity: submitting ? .6 : 1 }}>
                  {submitting ? 'Booking…' : 'Confirm Appointment ✓'}
                </button>
            }
          </div>
        </div>
      </div>
    </div>
  )
}
