import { useState, useEffect } from 'react'
import { GLOBAL_CSS } from './constants.js'
import { getSession, endSession } from './utils/auth.js'

// Public site
import Navbar       from './components/Navbar.jsx'
import Footer       from './components/Footer.jsx'
import HomePage     from './pages/HomePage.jsx'
import AboutPage    from './pages/AboutPage.jsx'
import ServicesPage from './pages/ServicesPage.jsx'
import TeamPage     from './pages/TeamPage.jsx'
import BlogPage     from './pages/BlogPage.jsx'
import BookingPage  from './pages/BookingPage.jsx'
import ContactPage  from './pages/ContactPage.jsx'

// Admin
import AdminLogin        from './pages/admin/AdminLogin.jsx'
import AdminLayout       from './pages/admin/AdminLayout.jsx'
import AdminDashboard    from './pages/admin/AdminDashboard.jsx'
import AdminAppointments from './pages/admin/AdminAppointments.jsx'
import AdminBlog         from './pages/admin/AdminBlog.jsx'
import AdminServices     from './pages/admin/AdminServices.jsx'
import AdminTestimonials from './pages/admin/AdminTestimonials.jsx'
import AdminContacts     from './pages/admin/AdminContacts.jsx'

export default function App() {
  const [page, setPage]           = useState('home')
  const [adminPage, setAdminPage] = useState('dashboard')
  const [isAdmin, setIsAdmin]     = useState(() => !!getSession())
  const [adminAuth, setAdminAuth] = useState(() => !!getSession())

  useEffect(() => {
    if (!document.getElementById('clinic-styles')) {
      const style = document.createElement('style')
      style.id = 'clinic-styles'
      style.innerHTML = GLOBAL_CSS
      document.head.appendChild(style)
    }
  }, [])

  // Fired by api.js when a request comes back 401 (expired/invalid JWT).
  // Local session record is stale at that point, so drop it and bounce
  // the admin back to the login screen instead of leaving them stuck on
  // a page full of silently-failed requests.
  useEffect(() => {
    const onExpired = () => {
      endSession()
      setAdminAuth(false)
      setIsAdmin(true)
      setAdminPage('dashboard')
    }
    window.addEventListener('auth:expired', onExpired)
    return () => window.removeEventListener('auth:expired', onExpired)
  }, [])

  const navigate = (p) => {
    if (p === 'admin') { setIsAdmin(true); return }
    setPage(p)
    setIsAdmin(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const renderPublicPage = () => {
    switch (page) {
      case 'home':     return <HomePage     navigate={navigate} />
      case 'about':    return <AboutPage    navigate={navigate} />
      case 'services': return <ServicesPage navigate={navigate} />
      case 'team':     return <TeamPage     navigate={navigate} />
      case 'blog':     return <BlogPage     navigate={navigate} />
      case 'booking':  return <BookingPage  navigate={navigate} />
      case 'contact':  return <ContactPage  navigate={navigate} />
      default:         return <HomePage     navigate={navigate} />
    }
  }

  const renderAdminPage = () => {
    switch (adminPage) {
      case 'dashboard':    return <AdminDashboard    setActivePage={setAdminPage} />
      case 'appointments': return <AdminAppointments />
      case 'blog':         return <AdminBlog />
      case 'services':     return <AdminServices />
      case 'testimonials': return <AdminTestimonials />
      case 'contacts':     return <AdminContacts />
      default:             return <AdminDashboard    setActivePage={setAdminPage} />
    }
  }

  // ADMIN MODE
  if (isAdmin) {
    if (!adminAuth) return <AdminLogin onLogin={() => setAdminAuth(true)} />
    return (
      <AdminLayout
        activePage={adminPage}
        setActivePage={setAdminPage}
        onLogout={() => { endSession(); setAdminAuth(false); setIsAdmin(false); setPage('home') }}
      >
        {renderAdminPage()}
      </AdminLayout>
    )
  }

  // PUBLIC MODE
  return (
    <div style={{ fontFamily:"'Nunito',sans-serif" }}>
      <Navbar page={page} navigate={navigate} />
      <main style={{ paddingTop: 80 }}>
        {renderPublicPage()}
      </main>
      <div style={{ textAlign:'center', padding:'10px', background:'#F8FAFC', borderTop:'1px solid #E2E8F0' }}>
        <span onClick={() => setIsAdmin(true)} style={{ fontSize:12, color:'#94A3B8', cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>
          🔒 Admin Login
        </span>
      </div>
      <Footer navigate={navigate} />
    </div>
  )
}
