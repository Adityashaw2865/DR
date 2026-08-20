import { useState } from 'react'
import { login } from '../../utils/auth.js'

export default function AdminLogin({ onLogin }) {
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)
  const [showPass, setShowPass] = useState(false)

  const handle = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await login(email, password)
      onLogin()
    } catch (err) {
      // Backend sends a clear message, including the rate-limit one
      // ("Too many login attempts...") when applicable.
      setError(err.message || 'Invalid email or password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(160deg,#ECFDF5 0%,#fff 50%,#FEF9EC 100%)',
      fontFamily: "'Nunito',sans-serif", padding: 24,
    }}>
      <div style={{ width: '100%', maxWidth: 420 }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div style={{ width: 60, height: 60, borderRadius: '50%', background: 'linear-gradient(135deg,#064E3B,#059669)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
            <span style={{ color: '#fff', fontSize: 24 }}>✦</span>
          </div>
          <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.9rem', fontWeight: 700, color: '#0B1120' }}>Dr. Subhoneel Clinic</h1>
          <p style={{ fontSize: 13, color: '#64748B', marginTop: 4, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase' }}>Admin Dashboard</p>
        </div>

        {/* Card */}
        <div style={{ background: '#fff', borderRadius: 20, boxShadow: '0 8px 40px rgba(6,78,59,.12)', padding: '36px 32px', border: '1px solid #E2E8F0' }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.5rem', fontWeight: 700, color: '#0B1120', marginBottom: 6 }}>Welcome back</h2>
          <p style={{ fontSize: 14, color: '#64748B', marginBottom: 28 }}>Sign in to access the admin panel.</p>

          <form onSubmit={handle}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 700, color: '#1E293B', marginBottom: 8 }}>Email Address</label>
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="admin@drsubhoneelclinic.com" required
                style={{ width: '100%', padding: '12px 14px', borderRadius: 10, border: '1.5px solid #E2E8F0', fontSize: 15, fontFamily: "'Nunito',sans-serif", transition: 'all .2s', outline: 'none' }}
                onFocus={e => e.target.style.borderColor = '#059669'}
                onBlur={e => e.target.style.borderColor = '#E2E8F0'}
              />
            </div>
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 700, color: '#1E293B', marginBottom: 8 }}>Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                  placeholder="Enter your password" required
                  style={{ width: '100%', padding: '12px 44px 12px 14px', borderRadius: 10, border: '1.5px solid #E2E8F0', fontSize: 15, fontFamily: "'Nunito',sans-serif", transition: 'all .2s', outline: 'none' }}
                  onFocus={e => e.target.style.borderColor = '#059669'}
                  onBlur={e => e.target.style.borderColor = '#E2E8F0'}
                />
                <span onClick={() => setShowPass(p => !p)} style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', fontSize: 16, color: '#64748B' }}>
                  {showPass ? '🙈' : '👁️'}
                </span>
              </div>
            </div>

            {error && (
              <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 10, padding: '10px 14px', fontSize: 13, color: '#DC2626', marginBottom: 16, fontWeight: 600 }}>
                ⚠️ {error}
              </div>
            )}

            <button type="submit" disabled={loading} style={{ width: '100%', background: 'linear-gradient(135deg,#064E3B,#059669)', color: '#fff', border: 'none', borderRadius: 10, padding: '14px', fontSize: 15, fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer', fontFamily: "'Nunito',sans-serif", opacity: loading ? .6 : 1, transition: 'all .3s', boxShadow: '0 4px 18px rgba(6,78,59,.3)' }}>
              {loading ? 'Signing in…' : 'Sign In →'}
            </button>
          </form>

        </div>
      </div>
    </div>
  )
}