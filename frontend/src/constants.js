// ─── COLORS ──────────────────────────────────────────────────────────────────
export const C = {
  emerald:      "#064E3B",
  emeraldMed:   "#059669",
  emeraldBright:"#10B981",
  emeraldLight: "#D1FAE5",
  emeraldPale:  "#ECFDF5",
  gold:         "#92731D",
  goldLight:    "#FEF9EC",
  white:        "#FFFFFF",
  dark:         "#0B1120",
  charcoal:     "#1E293B",
  gray:         "#64748B",
  grayLight:    "#F8FAFC",
  border:       "#E2E8F0",
}

// ─── GLOBAL CSS ───────────────────────────────────────────────────────────────
export const GLOBAL_CSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { overflow-x: hidden; font-family: 'Nunito', sans-serif; background: #fff; color: #0B1120; }

  @keyframes fadeUp  { from { opacity:0; transform:translateY(32px) } to { opacity:1; transform:translateY(0) } }
  @keyframes shimmer { 0%,100%{opacity:1} 50%{opacity:.5} }
  @keyframes floatY  { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }

  .fade-up    { animation: fadeUp .7s cubic-bezier(.22,.68,0,1.2) both; }
  .fade-up-d1 { animation-delay:.1s }
  .fade-up-d2 { animation-delay:.2s }
  .fade-up-d3 { animation-delay:.3s }

  .btn-primary {
    display: inline-block;
    background: linear-gradient(135deg,#064E3B,#059669);
    color: #fff; border: none; border-radius: 10px;
    padding: 14px 30px; font-family:'Nunito',sans-serif;
    font-size: 15px; font-weight: 700; cursor: pointer;
    box-shadow: 0 4px 20px rgba(6,78,59,.3);
    transition: all .3s; letter-spacing: .3px;
  }
  .btn-primary:hover { transform:translateY(-2px); box-shadow:0 8px 28px rgba(6,78,59,.4); }

  .btn-outline {
    display: inline-block;
    background: transparent; color: #064E3B;
    border: 2px solid #064E3B; border-radius: 10px;
    padding: 12px 28px; font-family:'Nunito',sans-serif;
    font-size: 15px; font-weight: 700; cursor: pointer;
    transition: all .3s;
  }
  .btn-outline:hover { background:#064E3B; color:#fff; }

  .card {
    background:#fff; border-radius:16px;
    box-shadow:0 2px 20px rgba(0,0,0,.07);
    transition: all .3s; border:1px solid #E2E8F0;
  }
  .card:hover { transform:translateY(-4px); box-shadow:0 12px 40px rgba(6,78,59,.13); }

  input, textarea, select { font-family:'Nunito',sans-serif; }
  input:focus, textarea:focus {
    outline: none !important;
    border-color: #059669 !important;
    box-shadow: 0 0 0 3px rgba(5,150,105,.12) !important;
  }

  ::-webkit-scrollbar { width:5px; }
  ::-webkit-scrollbar-thumb { background:#059669; border-radius:99px; }

  a { text-decoration:none; color:inherit; }

  .nav-link {
    font-family:'Nunito',sans-serif; font-size:14px;
    font-weight:700; cursor:pointer; text-transform:capitalize;
    letter-spacing:.3px; transition:color .2s; padding-bottom:3px;
  }

  .section-tag {
    display:inline-block; background:#ECFDF5; color:#059669;
    font-size:11px; font-weight:800; letter-spacing:2px;
    text-transform:uppercase; padding:6px 14px; border-radius:99px; margin-bottom:14px;
  }

  .section-title {
    font-family:'Cormorant Garamond',serif;
    font-size:clamp(1.9rem,4vw,2.8rem); font-weight:700;
    color:#0B1120; line-height:1.2; margin-bottom:16px;
  }

  .section-sub { color:#64748B; font-size:16px; line-height:1.8; max-width:580px; }

  .divider {
    width:56px; height:3px;
    background:linear-gradient(90deg,#064E3B,#10B981);
    border-radius:99px; margin:14px 0 26px;
  }

  .two-col {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 56px;
    align-items: center;
  }

  @media(max-width:768px){
    .hide-mobile  { display:none !important; }
    .two-col      { grid-template-columns:1fr !important; gap:32px !important; }
    .section-title{ font-size:1.75rem !important; }
    .three-col    { grid-template-columns:1fr !important; }
  }
`

// ─── DATA ─────────────────────────────────────────────────────────────────────
export const SERVICES = [
  { icon:"🩺", title:"General Health Consultation",    desc:"Comprehensive evaluation of your health concerns with a personalized treatment plan tailored to your needs." },
  { icon:"🛡️", title:"Preventive Care & Check-Ups",    desc:"Annual screenings, vaccinations, and wellness plans designed to keep you ahead of illness." },
  { icon:"💊", title:"Chronic Disease Management",     desc:"Ongoing expert management of diabetes, hypertension, thyroid disorders, and other chronic conditions." },
  { icon:"🌡️", title:"Acute Illness Treatment",        desc:"Rapid diagnosis and treatment for fever, infections, respiratory illness, and urgent health concerns." },
  { icon:"🔬", title:"Health Screening & Diagnostics", desc:"Full-spectrum diagnostic workups including blood panels, ECG, and referral coordination." },
  { icon:"👨‍👩‍👧", title:"Geriatric & Family Care",       desc:"Compassionate care for patients of all ages, from childhood wellness to senior health management." },
]

export const TESTIMONIALS = [
  { name:"Priya Sharma",      role:"Marketing Professional", rating:5, text:"Dr. Subhoneel takes time to truly listen. After years of misdiagnoses elsewhere, he identified my condition in the first visit. Exceptional doctor." },
  { name:"Rahul Bose",        role:"Business Owner",         rating:5, text:"The clinic is immaculate and the care is world-class. His approach is both scientific and deeply humane. I trust him completely." },
  { name:"Ananya Dutta",      role:"Teacher",                rating:5, text:"I've been bringing my entire family here for 3 years. The consistency, warmth, and expertise is unlike any clinic I've visited." },
  { name:"Mohan Chakraborty", role:"Retired Engineer",       rating:5, text:"Managing my diabetes has never been easier. His regular follow-ups and comprehensive approach have truly transformed my health." },
]

export const BLOG_POSTS = [
  { id:1, tag:"Preventive Care", img:"🩻", date:"March 12, 2025",    readTime:"5 min", title:"10 Screenings Every Adult Should Schedule This Year",     excerpt:"Proactive health screening can detect conditions years before symptoms appear. Here are the essential tests recommended for all adults." },
  { id:2, tag:"Nutrition",       img:"🥗", date:"February 28, 2025", readTime:"7 min", title:"The Role of Diet in Managing High Blood Pressure",          excerpt:"Evidence-based dietary changes that can significantly reduce hypertension without sole reliance on medication." },
  { id:3, tag:"Wellness",        img:"😴", date:"February 10, 2025", readTime:"4 min", title:"Sleep and Immunity: The Science Behind Rest",               excerpt:"Quality sleep is one of the most powerful immune system regulators — here is what the research says." },
  { id:4, tag:"Chronic Illness", img:"💉", date:"January 22, 2025",  readTime:"8 min", title:"Managing Diabetes Through Lifestyle: What Actually Works",   excerpt:"Beyond medication, targeted lifestyle interventions can dramatically improve blood sugar control and quality of life." },
  { id:5, tag:"Wellness",        img:"🧘", date:"January 5, 2025",   readTime:"6 min", title:"Why Stress Is the Silent Driver of Most Chronic Disease",    excerpt:"The physiological link between chronic stress and conditions like hypertension, diabetes, and IBS — and what to do about it." },
]

export const TIME_SLOTS = [
  "9:00 AM","9:30 AM","10:00 AM","10:30 AM","11:00 AM","11:30 AM",
  "2:00 PM","2:30 PM","3:00 PM","3:30 PM","4:00 PM","4:30 PM",
]

export const SERVICE_DETAILS = [
  {
    icon:"🩺", title:"General Health Consultation",
    who:"Suitable for patients of all ages with any health concern, from minor symptoms to complex conditions.",
    expect:"A thorough history, physical examination, investigation interpretation, and a clear personalized treatment plan.",
    desc:"Our general health consultations are the foundation of your care at Dr. Subhoneel Clinic. Whether you're visiting for a persistent cough, unexplained fatigue, or seeking a second opinion, Dr. Subhoneel gives you the time and attention your health deserves.",
  },
  {
    icon:"🛡️", title:"Preventive Care & Check-Ups",
    who:"All adults especially those aged 30 and above, or those with a family history of chronic conditions.",
    expect:"Blood pressure, blood glucose, cholesterol screening, BMI assessment, vaccination review, and personalized health plan.",
    desc:"Prevention is the most powerful form of medicine. Our annual check-up program is a comprehensive health inventory designed to catch problems early and establish a roadmap for sustained wellness.",
  },
  {
    icon:"💊", title:"Chronic Disease Management",
    who:"Patients living with diabetes, hypertension, thyroid disorders, asthma, COPD, or other long-term conditions.",
    expect:"Regular monitoring, medication optimization, lifestyle counseling, and specialist coordination when required.",
    desc:"Chronic conditions require consistent expert attention. Our structured management programs are designed to maximize your quality of life and prevent complications through proactive ongoing care.",
  },
  {
    icon:"🌡️", title:"Acute Illness Treatment",
    who:"Patients experiencing sudden or worsening symptoms such as fever, infection, chest pain, or breathlessness.",
    expect:"Prompt assessment, diagnostic tests if needed, and immediate treatment with a clear recovery plan.",
    desc:"When illness strikes suddenly, you need fast reliable care. We offer same-day appointments for acute conditions, ensuring accurate diagnosis and effective treatment without delay.",
  },
  {
    icon:"🔬", title:"Health Screening & Diagnostics",
    who:"Patients requiring routine or targeted health investigations.",
    expect:"On-site ECG, blood panel coordination, urine analysis, and referral to diagnostic partners for advanced imaging.",
    desc:"Our diagnostic services provide the information needed to make confident clinical decisions. From simple blood tests to advanced screening protocols, we coordinate all investigations through trusted partners.",
  },
  {
    icon:"👨‍👩‍👧", title:"Geriatric & Family Care",
    who:"Elderly patients and families seeking a single trusted physician for all members.",
    expect:"Age-appropriate assessments, fall risk evaluation, polypharmacy review, and coordination with specialists.",
    desc:"We are proud to serve families across generations. Our approach to geriatric care emphasizes independence, dignity, and quality of life, with particular attention to the unique health needs of older adults.",
  },
]
