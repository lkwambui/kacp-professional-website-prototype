import { useState } from "react";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router";
import { Helmet } from "react-helmet-async";
import {
  Menu, X, ChevronRight, Search, Bell, User, Calendar,
  BookOpen, FileText, Users, Award, Globe, Shield, TrendingUp,
  BarChart2, Settings, ArrowRight, Star, Check, Activity,
  Phone, Mail, MapPin, Download, ChevronDown, Plus, Eye,
  Clock, Newspaper, LogIn, Target, LayoutDashboard,
  MessageSquare, Edit, Trash2, Filter, AlertCircle,
} from "lucide-react";

// ─── NAVBAR ──────────────────────────────────────────────────────────────────

function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const pathname = window.location.pathname;
  const links: { label: string; to: string }[] = [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Membership", to: "/membership" },
    { label: "Events", to: "/events" },
    { label: "Publications", to: "/publications" },
    { label: "News", to: "/news" },
    { label: "Contact", to: "/contact" },
  ];
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/96 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shrink-0">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <div className="text-primary font-bold text-sm leading-tight font-heading">KACP</div>
              <div className="text-muted-foreground text-[10px] leading-tight hidden sm:block">Kenya Association of Clinical Pathologists</div>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-5">
            {links.map(l => (
              <Link key={l.to} to={l.to}
                className={`text-sm font-medium transition-colors ${pathname === l.to ? "text-primary" : "text-foreground/65 hover:text-primary"}`}>
                {l.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <Link to="/dashboard" className="flex items-center gap-1.5 text-sm text-foreground/65 hover:text-primary transition-colors">
              <LogIn className="w-4 h-4" />Member Login
            </Link>
            <Link to="/membership" className="px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary/90 transition-colors">
              Join Now
            </Link>
            <Link to="/admin" className="px-3 py-1.5 text-xs text-muted-foreground border border-border rounded-lg hover:text-primary transition-colors">
              Admin
            </Link>
          </div>

          <button className="lg:hidden p-2" onClick={() => setOpen(!open)}>
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden bg-white border-t border-border px-4 py-3 space-y-1">
            {links.map(l => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)}
                className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${pathname === l.to ? "bg-primary/10 text-primary" : "text-foreground/70"}`}>
                {l.label}
              </Link>
            ))}
            <div className="pt-2 flex gap-2">
              <Link to="/dashboard" onClick={() => setOpen(false)} className="flex-1 py-2.5 border border-border rounded-lg text-sm font-medium text-center">Login</Link>
              <Link to="/membership" onClick={() => setOpen(false)} className="flex-1 py-2.5 bg-primary text-white rounded-lg text-sm font-semibold text-center">Join Now</Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="bg-foreground text-white">
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg font-heading">KACP</span>
            </div>
            <p className="text-white/55 text-sm leading-relaxed mb-5">
              Advancing diagnostic medicine and laboratory excellence across East Africa since 1982.
            </p>
            <div className="flex gap-2.5">
              {["𝕏", "in", "f", "▶"].map((s, i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center cursor-pointer hover:bg-primary transition-colors text-xs font-bold">
                  {s}
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/35 mb-4">About KACP</h4>
            <ul className="space-y-2">
              {["Our History", "Vision & Mission", "Leadership", "Council Members", "Strategic Plan 2024–2030"].map(l => (
                <li key={l}><Link to="/about" className="text-sm text-white/60 hover:text-white transition-colors">{l}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/35 mb-4">Membership</h4>
            <ul className="space-y-2">
              {["Join KACP", "Renew Membership", "Member Benefits", "Categories", "CPD Programme"].map(l => (
                <li key={l}><Link to="/membership" className="text-sm text-white/60 hover:text-white transition-colors">{l}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/35 mb-4">Secretariat</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                <span className="text-sm text-white/60">Upper Hill Medical Centre, Nairobi, Kenya</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <span className="text-sm text-white/60">+254 20 2722 545</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-accent shrink-0" />
                <span className="text-sm text-white/60">info@kacp.or.ke</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/35">© 2024 Kenya Association of Clinical Pathologists. All rights reserved.</p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Use", "Cookie Policy"].map(l => (
              <button key={l} className="text-xs text-white/35 hover:text-white/60 transition-colors">{l}</button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── HOME PAGE ────────────────────────────────────────────────────────────────

function HomePage() {
  const navigate = useNavigate();
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const stats = [
    { value: "2,400+", label: "Active Members", icon: Users },
    { value: "47", label: "Annual Events", icon: Calendar },
    { value: "120+", label: "Publications", icon: BookOpen },
    { value: "6", label: "EAC Countries", icon: Globe },
  ];

  const benefits = [
    { icon: Award, title: "CPD Accreditation", desc: "Earn Continuing Professional Development points through KACP-accredited workshops, seminars, and conferences recognised across the EAC." },
    { icon: BookOpen, title: "Research Access", desc: "Unlimited access to the East African Journal of Clinical Pathology and our growing digital repository of diagnostic medicine research." },
    { icon: Users, title: "Professional Network", desc: "Connect with 2,400+ clinical pathologists, laboratory scientists, and diagnostic specialists at regional and international events." },
    { icon: Shield, title: "Advocacy & Policy", desc: "KACP represents the profession in national policy forums, shaping laboratory standards and the health workforce agenda." },
    { icon: TrendingUp, title: "Career Development", desc: "Access mentorship programmes, international fellowships, job boards, and exchange placements with global partner associations." },
    { icon: Globe, title: "International Links", desc: "Affiliate benefits with IACP, ASCP, and the Royal College of Pathologists, including collaborative research and faculty exchange." },
  ];

  const news = [
    { cat: "Research", date: "June 20, 2024", title: "KACP Releases Updated National Guidelines for Malaria Rapid Diagnostic Testing", excerpt: "Updated guidelines align Kenyan laboratory practice with WHO 2023 recommendations, incorporating emerging resistance patterns.", img: "1579165466741-7f35e4755660" },
    { cat: "Events", date: "June 15, 2024", title: "42nd Annual Scientific Conference: Call for Abstracts Now Open", excerpt: "Submissions invited for oral and poster presentations at Kenya's premier annual pathology conference in Mombasa, September 2024.", img: "1582719471384-894fbb16e074" },
    { cat: "Policy", date: "June 10, 2024", title: "KACP Delegation Meets Ministry of Health on Laboratory Workforce Strategy", excerpt: "Council members held a productive engagement with the Cabinet Secretary on the National Laboratory Workforce Strategy 2024–2030.", img: "1576091160399-112ba8d25d1d" },
  ];

  const events = [
    { date: "Sep 12–14", title: "42nd Annual Scientific Conference", location: "Mombasa, Kenya", type: "Conference" },
    { date: "Jul 20", title: "CPD Workshop: Haematology Update", location: "Nairobi, Kenya", type: "Workshop" },
    { date: "Aug 3", title: "Webinar: AI in Histopathology", location: "Online", type: "Webinar" },
    { date: "Oct 5", title: "EQA Annual Review Workshop", location: "Nairobi, Kenya", type: "Workshop" },
  ];

  const testimonials = [
    { quote: "KACP has transformed how I practice. The CPD programmes, peer network, and access to up-to-date guidelines have genuinely elevated the quality of my diagnostic work.", name: "Dr. Amina Odhiambo", title: "Consultant Haematologist, Kenyatta National Hospital" },
    { quote: "Being part of KACP opened doors I never anticipated — from regional collaborations to presenting at IACP. It is the most valuable professional investment I have made.", name: "Dr. Julius Kariuki", title: "Clinical Biochemist, Aga Khan University Hospital" },
    { quote: "As a young laboratory scientist, KACP's mentorship programme gave me direction. The association genuinely invests in the next generation of diagnosticians.", name: "Ms. Grace Mutua", title: "Senior Medical Laboratory Scientist, Mater Hospital" },
  ];

  const partners = ["WHO Kenya", "KEMRI", "KMPDC", "IACP", "ASCP", "University of Nairobi", "Aga Khan Health", "USAID Kenya"];

  return (
    <div>
      <Helmet><title>KACP | Kenya Association of Clinical Pathologists</title><meta name="description" content="KACP unites 2,400+ clinical pathologists, laboratory scientists, and diagnostic medicine specialists across East Africa. Join, attend events, access publications, and advance your career." /></Helmet>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-[#002f4e]">
          <img src="https://images.unsplash.com/photo-1579165466741-7f35e4755660?w=1920&h=1080&fit=crop&auto=format" alt="Clinical laboratory professional" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#003d6b]/90 via-[#005B96]/60 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 py-32 grid grid-cols-1 lg:grid-cols-5 gap-12 items-center w-full">
          <div className="lg:col-span-3">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded-full mb-6 border border-white/20">
              <div className="w-1.5 h-1.5 rounded-full bg-[#43A047] animate-pulse" />
              <span className="text-white/85 text-xs font-medium tracking-wide">Kenya's Premier Pathology Association · Est. 1982</span>
            </div>
            <h1 className="text-4xl lg:text-5xl xl:text-hero font-bold text-white mb-6 font-heading">
              Advancing<br />Diagnostic<br /><span className="text-[#43A047]">Excellence</span>
            </h1>
            <p className="text-white/75 text-lg leading-relaxed mb-8 max-w-lg">
              KACP unites 2,400+ clinical pathologists, laboratory scientists, and diagnostic medicine specialists committed to elevating patient care across East Africa.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => navigate("/membership")} className="px-7 py-3.5 bg-[#43A047] hover:bg-[#388E3C] text-white font-semibold rounded-xl transition-all hover:shadow-xl hover:shadow-[#43A047]/25 hover:-translate-y-0.5">
                Become a Member
              </button>
              <button onClick={() => navigate("/about")} className="px-7 py-3.5 bg-white/12 hover:bg-white/20 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/25 transition-all">
                Learn About KACP
              </button>
            </div>
          </div>
          <div className="hidden lg:block lg:col-span-2">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-5 grid grid-cols-2 gap-3">
              {stats.map(s => {
                const Icon = s.icon;
                return (
                  <div key={s.label} className="text-center p-4 rounded-xl bg-white/10">
                    <Icon className="w-5 h-5 text-[#43A047] mx-auto mb-2" />
                    <div className="text-3xl font-bold text-white mb-0.5 font-heading">{s.value}</div>
                    <div className="text-white/60 text-xs">{s.label}</div>
                  </div>
                );
              })}
            </div>
            <div className="mt-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#43A047] flex items-center justify-center shrink-0">
                <Award className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-white font-semibold text-sm">ISO 17025 Advocate</div>
                <div className="text-white/55 text-xs">Setting national laboratory standards</div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-white/40">
          <span className="text-xs tracking-widest">SCROLL</span>
          <div className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent" />
        </div>
      </section>

      {/* MOBILE STATS */}
      <section className="lg:hidden bg-primary py-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {stats.map(s => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="text-center">
                <Icon className="w-5 h-5 text-[#43A047] mx-auto mb-1" />
                <div className="text-2xl font-bold text-white font-heading">{s.value}</div>
                <div className="text-white/60 text-xs mt-0.5">{s.label}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest mb-5">
              <div className="w-8 h-px bg-primary" />About KACP
            </div>
            <h2 className="text-3xl lg:text-section-heading font-bold text-foreground mb-6 leading-tight font-heading">
              Shaping Laboratory Medicine Across East Africa
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Founded in 1982, the Kenya Association of Clinical Pathologists (KACP) is the leading professional body for clinical pathologists, laboratory scientists, and diagnostic medicine specialists in Kenya and the East African Community.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              We serve as the authoritative voice for the profession — setting standards, providing CPD, influencing health policy, fostering research, and connecting members to global networks that advance diagnostic excellence.
            </p>
            <div className="grid grid-cols-2 gap-3 mb-8">
              {[
                { label: "Founded", value: "1982" },
                { label: "Headquarters", value: "Nairobi, Kenya" },
                { label: "Regional Chapters", value: "8" },
                { label: "Institutional Partners", value: "32" },
              ].map(item => (
                <div key={item.label} className="bg-muted rounded-xl p-4">
                  <div className="text-2xl font-bold text-primary mb-0.5 font-heading">{item.value}</div>
                  <div className="text-muted-foreground text-xs">{item.label}</div>
                </div>
              ))}
            </div>
            <button onClick={() => navigate("/about")} className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all">
              Our Full Story <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl bg-muted">
              <img src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=700&h=520&fit=crop&auto=format" alt="KACP pathology team" className="w-full h-80 object-cover" />
            </div>
            <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-xl p-4 border border-border">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <div className="font-bold text-foreground text-sm">Accreditation Advocate</div>
                  <div className="text-muted-foreground text-xs">ISO 15189 · ISO 17025</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-24 bg-muted/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest mb-4">
              <div className="w-8 h-px bg-primary" />Why Join KACP<div className="w-8 h-px bg-primary" />
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground font-heading">Membership Benefits</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b, i) => {
              const Icon = b.icon;
              return (
                <div key={i} className="bg-white rounded-2xl p-6 border border-border shadow-card hover:border-primary/30 hover:shadow-card-hover transition-all group cursor-default">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                    <Icon className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{b.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{b.desc}</p>
                </div>
              );
            })}
          </div>
          <div className="text-center mt-10">
            <button onClick={() => navigate("/membership")} className="px-8 py-3.5 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-colors">
              Explore Membership Options
            </button>
          </div>
        </div>
      </section>

      {/* LATEST NEWS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="inline-flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest mb-3">
                <div className="w-8 h-px bg-primary" />Stay Informed
              </div>
              <h2 className="text-3xl lg:text-section-heading font-bold text-foreground font-heading">Latest News</h2>
            </div>
            <button onClick={() => navigate("/news")} className="hidden md:flex items-center gap-1.5 text-primary font-semibold text-sm hover:gap-2.5 transition-all">
              All News <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {news.map((n, i) => (
              <article key={i} className="group cursor-pointer" onClick={() => navigate("/news")}>
                <div className="rounded-2xl overflow-hidden mb-4 bg-muted h-48">
                  <img src={`https://images.unsplash.com/photo-${n.img}?w=600&h=350&fit=crop&auto=format`} alt={n.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-semibold rounded-md">{n.cat}</span>
                  <span className="text-muted-foreground text-xs">{n.date}</span>
                </div>
                <h3 className="font-bold text-foreground mb-2 leading-snug group-hover:text-primary transition-colors line-clamp-2">{n.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">{n.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EVENTS */}
      <section className="py-24" style={{ background: "linear-gradient(135deg,#003d6b 0%,#005B96 60%,#006ea8 100%)" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="inline-flex items-center gap-2 text-white/50 text-xs font-bold uppercase tracking-widest mb-3">
                <div className="w-8 h-px bg-white/40" />What's Coming
              </div>
              <h2 className="text-4xl font-bold text-white font-heading">Upcoming Events</h2>
            </div>
            <button onClick={() => navigate("/events")} className="hidden md:flex items-center gap-1.5 text-white/70 hover:text-white font-semibold text-sm transition-colors">
              Full Calendar <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {events.map((e, i) => (
              <div key={i} onClick={() => navigate("/events")} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/15 hover:bg-white/18 transition-colors cursor-pointer group">
                <div className="text-[#43A047] text-sm font-bold mb-3">{e.date}</div>
                <h3 className="text-white font-semibold text-sm leading-snug mb-2 group-hover:text-[#43A047] transition-colors">{e.title}</h3>
                <div className="flex items-center gap-1.5 text-white/45 text-xs mb-2">
                  <MapPin className="w-3 h-3" />{e.location}
                </div>
                <span className="inline-block px-2 py-0.5 bg-white/10 rounded-full text-white/50 text-[10px] font-medium">{e.type}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PUBLICATIONS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest mb-5">
              <div className="w-8 h-px bg-primary" />Knowledge Repository
            </div>
            <h2 className="text-3xl lg:text-section-heading font-bold text-foreground mb-6 leading-tight font-heading">Research &amp; Publications</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Access the East African Journal of Clinical Pathology, KACP clinical guidelines, position papers, and a growing research repository relevant to laboratory medicine in our region.
            </p>
            <div className="space-y-3 mb-8">
              {["East African Journal of Clinical Pathology (EAJCP)", "National Laboratory Medicine Guidelines", "KACP Position Statements & White Papers", "Conference Proceedings Archive"].map(item => (
                <div key={item} className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#43A047] shrink-0" />
                  <span className="text-foreground text-sm">{item}</span>
                </div>
              ))}
            </div>
            <button onClick={() => navigate("/publications")} className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all">
              Browse Publications <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {[
              { title: "EAJCP Vol. 12, Issue 2", type: "Journal", year: "2024" },
              { title: "Malaria RDT Guidelines 2024", type: "Guideline", year: "2024" },
              { title: "TB Laboratory Diagnostics", type: "White Paper", year: "2023" },
              { title: "EQA Scheme Report 2023", type: "Report", year: "2023" },
            ].map((pub, i) => (
              <div key={i} onClick={() => navigate("/publications")} className="bg-muted rounded-2xl p-4 hover:bg-primary/5 transition-colors cursor-pointer group border border-transparent hover:border-primary/20">
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary transition-colors">
                  <BookOpen className="w-4 h-4 text-primary group-hover:text-white transition-colors" />
                </div>
                <div className="text-[10px] text-muted-foreground mb-1 uppercase font-semibold tracking-wide">{pub.type} · {pub.year}</div>
                <div className="text-sm font-semibold text-foreground leading-snug">{pub.title}</div>
                <div className="mt-2 flex items-center gap-1 text-primary text-xs font-medium">
                  <Download className="w-3 h-3" />Download PDF
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-muted/40">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest mb-5">
            <div className="w-8 h-px bg-primary" />Member Voices<div className="w-8 h-px bg-primary" />
          </div>
          <h2 className="text-3xl lg:text-section-heading font-bold text-foreground mb-12 font-heading">What Our Members Say</h2>
          <div className="bg-white rounded-3xl p-10 shadow-lg border border-border mb-6">
            <div className="flex justify-center gap-1 mb-5">
              {[0,1,2,3,4].map(i => <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />)}
            </div>
            <blockquote className="text-lg text-foreground leading-relaxed mb-6 italic font-heading">
              &ldquo;{testimonials[testimonialIdx].quote}&rdquo;
            </blockquote>
            <div className="font-semibold text-foreground">{testimonials[testimonialIdx].name}</div>
            <div className="text-muted-foreground text-sm">{testimonials[testimonialIdx].title}</div>
          </div>
          <div className="flex justify-center gap-2">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setTestimonialIdx(i)}
                className={`w-2 h-2 rounded-full transition-all ${i === testimonialIdx ? "bg-primary w-6" : "bg-border hover:bg-muted-foreground"}`} />
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="py-24 bg-white border-t border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-8">
            <div className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">Partners &amp; Affiliates</div>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-4">
            {partners.map(p => (
              <div key={p} className="px-5 py-2.5 bg-muted rounded-xl text-muted-foreground text-sm font-medium hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer">
                {p}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── ABOUT PAGE ───────────────────────────────────────────────────────────────

function AboutPage() {
  const council = [
    { name: "Prof. David Mwangi", role: "President", img: "1560250097-0b93528c311a" },
    { name: "Dr. Wanjiku Kamau", role: "Vice President", img: "1573496359142-b8d87734a5a2" },
    { name: "Dr. Samuel Otieno", role: "Secretary General", img: "1472099645785-5658abf4ff4e" },
    { name: "Dr. Fatuma Hassan", role: "Treasurer", img: "1559839734-2b71ea197ec2" },
    { name: "Dr. Peter Njoroge", role: "Editor-in-Chief, EAJCP", img: "1507003211169-0a1dd7228f2d" },
    { name: "Dr. Grace Waweru", role: "CPD Coordinator", img: "1580489944761-15a19d654956" },
  ];
  const timeline = [
    { year: "1982", title: "Foundation", desc: "KACP established by 24 founding clinical pathologists at Kenyatta National Hospital, Nairobi." },
    { year: "1989", title: "First Journal", desc: "Launch of the East African Journal of Clinical Pathology — the first peer-reviewed pathology journal in sub-Saharan Africa." },
    { year: "1995", title: "Regional Expansion", desc: "KACP establishes affiliate chapters in Uganda, Tanzania, and Rwanda, becoming a truly regional body." },
    { year: "2005", title: "EQA Scheme", desc: "Launch of the national External Quality Assessment scheme, improving laboratory performance across all 47 counties." },
    { year: "2015", title: "Digital Platform", desc: "Introduction of the online member portal with CPD tracking, digital publications, and event registration." },
    { year: "2024", title: "Strategic Plan 2024–2030", desc: "Adoption of the bold new strategic plan anchored on Universal Health Coverage and precision diagnostics." },
  ];
  const objectives = [
    { n: "01", title: "Advance Scientific Excellence", desc: "Promote research, evidence-based practice, and continuous learning among all members." },
    { n: "02", title: "Strengthen Laboratory Systems", desc: "Partner with the MOH and global agencies to improve laboratory infrastructure, quality, and accreditation." },
    { n: "03", title: "Grow & Retain Membership", desc: "Expand KACP's reach to all 47 counties and across the East African Community." },
    { n: "04", title: "Influence Health Policy", desc: "Advocate for a robust laboratory workforce strategy and adequate public investment in diagnostics." },
    { n: "05", title: "Foster Regional Integration", desc: "Build collaborative networks with pathology associations across Africa and globally." },
    { n: "06", title: "Drive Digital Transformation", desc: "Leverage technology to improve CPD delivery, publications access, and member services." },
  ];
  return (
    <div className="pt-16">
      <Helmet><title>About KACP | Kenya Association of Clinical Pathologists</title><meta name="description" content="Founded in 1982, KACP is the leading professional body for clinical pathologists and laboratory scientists in Kenya and East Africa. Learn about our history, leadership, and strategic objectives." /></Helmet>
      <div className="relative py-24 overflow-hidden bg-[#003d6b]">
        <img src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=1920&h=500&fit=crop&auto=format" alt="" className="absolute inset-0 w-full h-full object-cover opacity-15" />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-white/50 text-xs mb-3">Home / About</div>
          <h1 className="text-4xl lg:text-page-heading font-bold text-white mb-4 font-heading">About KACP</h1>
          <p className="text-white/65 text-lg max-w-xl">Over four decades of advancing clinical pathology and laboratory medicine in Kenya and East Africa.</p>
        </div>
      </div>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-primary rounded-2xl p-8">
            <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center mb-4">
              <Eye className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3 font-heading">Our Vision</h3>
            <p className="text-white/80 leading-relaxed">To be the leading authority in clinical pathology and laboratory medicine in East Africa — driving diagnostic excellence that saves lives and promotes equitable health outcomes for all.</p>
          </div>
          <div className="rounded-2xl p-8" style={{ background: "#009688" }}>
            <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center mb-4">
              <Target className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3 font-heading">Our Mission</h3>
            <p className="text-white/80 leading-relaxed">To unite, represent, and develop clinical pathologists and laboratory professionals through education, advocacy, research, and the highest standards of professional practice.</p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/40">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-section-heading font-bold text-foreground font-heading">Our History</h2>
          </div>
          <div className="space-y-0">
            {timeline.map((item, i) => (
              <div key={i} className="flex gap-5">
                <div className="flex flex-col items-center">
                  <div className="w-11 h-11 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xs shrink-0 font-heading">{item.year}</div>
                  {i < timeline.length - 1 && <div className="w-px flex-1 bg-border mt-1" />}
                </div>
                <div className="pt-2 pb-8">
                  <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-section-heading font-bold text-foreground font-heading">Leadership Council</h2>
            <p className="text-muted-foreground mt-2 text-sm">Elected officers serving the 2023–2026 term</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {council.map((m, i) => (
              <div key={i} className="text-center group">
                <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-3 ring-2 ring-border group-hover:ring-primary transition-all bg-muted">
                  <img src={`https://images.unsplash.com/photo-${m.img}?w=200&h=200&fit=crop&auto=format`} alt={m.name} className="w-full h-full object-cover" />
                </div>
                <div className="text-sm font-semibold text-foreground leading-tight">{m.name}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{m.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-section-heading font-bold text-foreground font-heading">Strategic Objectives 2024–2030</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {objectives.map((obj, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-border shadow-card hover:shadow-card-hover transition-shadow">
                <div className="text-primary font-bold text-xs mb-3" style={{ fontFamily: "monospace" }}>{obj.n}</div>
                <h3 className="font-semibold text-foreground mb-2">{obj.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{obj.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── MEMBERSHIP PAGE ──────────────────────────────────────────────────────────

function MembershipPage() {
  const [tab, setTab] = useState<"categories" | "register" | "renew" | "faq">("categories");
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  const categories = [
    { name: "Fellow (FKACP)", fee: "KES 8,000/yr", elig: "Consultant Pathologist or equivalent with ≥5 years post-qualification", color: "bg-primary" },
    { name: "Full Member", fee: "KES 5,000/yr", elig: "Registered Clinical Pathologist or Medical Laboratory Scientist", color: "bg-[#009688]" },
    { name: "Associate Member", fee: "KES 3,000/yr", elig: "Trainee pathologist / laboratory scientist in an accredited programme", color: "bg-[#43A047]" },
    { name: "Student Member", fee: "KES 1,000/yr", elig: "Enrolled in a recognised undergraduate laboratory science programme", color: "bg-muted-foreground" },
    { name: "Institutional Member", fee: "KES 50,000/yr", elig: "Hospitals, diagnostic laboratories, and academic institutions", color: "bg-foreground" },
    { name: "Honorary Member", fee: "Complimentary", elig: "Distinguished individuals admitted by invitation of the Council", color: "bg-yellow-700" },
  ];

  const faqs = [
    { q: "How do I renew my membership?", a: "Log into your member portal and navigate to 'Renew Membership'. Pay via M-Pesa, bank transfer, or credit/debit card. Your CPD certificate is issued within 48 hours of payment confirmation." },
    { q: "Is CPD mandatory for membership renewal?", a: "Full and Fellow members must accumulate a minimum of 20 CPD points per year for renewal. Associates and students are currently exempt from this requirement." },
    { q: "How are CPD points calculated?", a: "Points by activity type: Annual Scientific Conference (10 pts), half-day workshop (5 pts), webinar (2 pts), peer-reviewed publication (10 pts), and case presentation at a KACP meeting (3 pts)." },
    { q: "Can I upgrade my membership category?", a: "Yes. Submit an upgrade application via the member portal with supporting documents. Category upgrades are reviewed by the Membership Committee on a quarterly basis." },
    { q: "What happens if I miss my renewal deadline?", a: "Your membership enters a 60-day grace period during which access is maintained. After 60 days, the account is suspended and a KES 500 reinstatement fee applies alongside the annual subscription." },
  ];

  return (
    <div className="pt-16">
      <Helmet><title>Membership | KACP</title><meta name="description" content="Join the Kenya Association of Clinical Pathologists. Choose from Fellow, Full, Associate, Student, or Institutional membership categories with CPD accreditation and professional networking." /></Helmet>
      <div className="relative py-24 bg-[#003d6b]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-white/50 text-xs mb-3">Home / Membership</div>
          <h1 className="text-4xl lg:text-page-heading font-bold text-white mb-4 font-heading">Membership</h1>
          <p className="text-white/65 text-lg">Join the professional home of Kenya's clinical pathologists and laboratory scientists.</p>
        </div>
      </div>

      <div className="sticky top-16 bg-white border-b border-border z-30">
        <div className="max-w-7xl mx-auto px-6 flex gap-1 overflow-x-auto scrollbar-hide">
          {(["categories", "register", "renew", "faq"] as const).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-5 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${tab === t ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}>
              {t === "categories" ? "Membership Categories" : t === "register" ? "Join KACP" : t === "renew" ? "Renew Membership" : "FAQs"}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-24">
        {tab === "categories" && (
          <div>
            <h2 className="text-2xl lg:text-card-title font-bold text-foreground mb-2 font-heading">Membership Categories</h2>
            <p className="text-muted-foreground mb-10 text-sm">Choose the category that best reflects your qualifications and career stage.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((cat, i) => (
                <div key={i} className="rounded-2xl overflow-hidden border border-border shadow-card hover:shadow-card-hover transition-shadow">
                  <div className={`${cat.color} px-6 py-5`}>
                    <h3 className="text-white font-bold text-lg mb-1">{cat.name}</h3>
                    <div className="text-white/80 text-2xl font-bold font-heading">{cat.fee}</div>
                  </div>
                  <div className="bg-white p-5">
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{cat.elig}</p>
                    <button onClick={() => setTab("register")} className="w-full py-2.5 bg-muted hover:bg-primary hover:text-white rounded-xl text-sm font-medium transition-colors">
                      Apply Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "register" && (
          <div className="max-w-2xl">
            <h2 className="text-2xl lg:text-card-title font-bold text-foreground mb-2 font-heading">Join KACP</h2>
            <p className="text-muted-foreground mb-8 text-sm">Complete this form to begin your membership application. The Secretariat will review and respond within 5 business days.</p>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-foreground mb-1.5">First Name</label><input type="text" placeholder="John" className="w-full px-4 py-2.5 bg-muted rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm" /></div>
                <div><label className="block text-sm font-medium text-foreground mb-1.5">Last Name</label><input type="text" placeholder="Doe" className="w-full px-4 py-2.5 bg-muted rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm" /></div>
              </div>
              <div><label className="block text-sm font-medium text-foreground mb-1.5">Email Address</label><input type="email" placeholder="john.doe@hospital.ke" className="w-full px-4 py-2.5 bg-muted rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm" /></div>
              <div><label className="block text-sm font-medium text-foreground mb-1.5">Phone Number</label><input type="tel" placeholder="+254 7XX XXX XXX" className="w-full px-4 py-2.5 bg-muted rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm" /></div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Membership Category</label>
                <select className="w-full px-4 py-2.5 bg-muted rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm appearance-none">
                  {categories.map(c => <option key={c.name}>{c.name}</option>)}
                </select>
              </div>
              <div><label className="block text-sm font-medium text-foreground mb-1.5">Current Institution / Employer</label><input type="text" placeholder="Kenyatta National Hospital" className="w-full px-4 py-2.5 bg-muted rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm" /></div>
              <div><label className="block text-sm font-medium text-foreground mb-1.5">Professional Registration Number (KMPDC)</label><input type="text" placeholder="KMPDC/MLS/XXXXX" className="w-full px-4 py-2.5 bg-muted rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm" /></div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Upload Qualification Certificate</label>
                <div className="w-full px-4 py-8 bg-muted rounded-xl border-2 border-dashed border-border text-center text-sm text-muted-foreground cursor-pointer hover:border-primary/40 transition-colors">
                  Click to upload or drag &amp; drop (PDF, JPG — max 5 MB)
                </div>
              </div>
              <button className="w-full py-3.5 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-colors">Submit Application</button>
            </div>
          </div>
        )}

        {tab === "renew" && (
          <div className="max-w-lg">
            <h2 className="text-2xl lg:text-card-title font-bold text-foreground mb-2 font-heading">Renew Membership</h2>
            <p className="text-muted-foreground mb-8 text-sm">Enter your membership number to look up your account and proceed to payment.</p>
            <div className="space-y-4">
              <div><label className="block text-sm font-medium text-foreground mb-1.5">Membership Number</label><input type="text" placeholder="KACP/2019/001234" className="w-full px-4 py-2.5 bg-muted rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm font-mono" /></div>
              <div><label className="block text-sm font-medium text-foreground mb-1.5">Email Address</label><input type="email" placeholder="your@email.com" className="w-full px-4 py-2.5 bg-muted rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm" /></div>
              <div className="bg-primary/6 rounded-xl p-4 border border-primary/20">
                <div className="flex items-center gap-2 text-primary text-sm font-semibold mb-1"><AlertCircle className="w-4 h-4" />Renewal Deadline</div>
                <p className="text-sm text-muted-foreground">Annual renewals are due 31 December. Members who renew before 30 November receive a KES 500 early-bird discount.</p>
              </div>
              <button className="w-full py-3.5 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-colors">Look Up Account</button>
            </div>
          </div>
        )}

        {tab === "faq" && (
          <div className="max-w-2xl">
            <h2 className="text-2xl lg:text-card-title font-bold text-foreground mb-2 font-heading">Frequently Asked Questions</h2>
            <p className="text-muted-foreground mb-8 text-sm">Answers to common membership questions.</p>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <div key={i} className="bg-white rounded-2xl border border-border overflow-hidden">
                  <button onClick={() => setFaqOpen(faqOpen === i ? null : i)} className="w-full flex items-center justify-between px-6 py-4 text-left">
                    <span className="font-medium text-foreground text-sm pr-4">{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform ${faqOpen === i ? "rotate-180" : ""}`} />
                  </button>
                  {faqOpen === i && (
                    <div className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed border-t border-border pt-4">{faq.a}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── MEMBER DASHBOARD ─────────────────────────────────────────────────────────

function DashboardPage() {
  const [section, setSection] = useState("overview");

  const sidebarItems = [
    { id: "overview", label: "Dashboard", icon: LayoutDashboard },
    { id: "profile", label: "My Profile", icon: User },
    { id: "membership", label: "Membership Status", icon: Shield },
    { id: "certificates", label: "Certificates", icon: Award },
    { id: "events", label: "My Events", icon: Calendar },
    { id: "publications", label: "Publications", icon: BookOpen },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "downloads", label: "Downloads", icon: Download },
  ];

  return (
    <div className="pt-16 min-h-screen bg-muted/30 flex">
      <Helmet><title>Member Dashboard | KACP</title><meta name="description" content="KACP member portal — track CPD points, manage your profile, view certificates, and register for events." /></Helmet>
      <aside className="hidden md:flex flex-col w-60 bg-white border-r border-border fixed top-16 h-[calc(100vh-4rem)] overflow-y-auto">
        <div className="p-5 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm">DK</div>
            <div>
              <div className="text-sm font-semibold text-foreground">Dr. Daniel Kamau</div>
              <div className="text-xs text-muted-foreground">Full Member · Active</div>
            </div>
          </div>
        </div>
        <nav className="p-3 space-y-0.5 flex-1">
          {sidebarItems.map(item => {
            const Icon = item.icon;
            return (
              <button key={item.id} onClick={() => setSection(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${section === item.id ? "bg-primary text-white" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}>
                <Icon className="w-4 h-4" />{item.label}
              </button>
            );
          })}
        </nav>
        <div className="p-4 border-t border-border">
          <button className="w-full py-2 text-xs text-muted-foreground hover:text-foreground transition-colors">Sign Out</button>
        </div>
      </aside>

      <main className="flex-1 md:ml-60 p-8">
        {section === "overview" && (
          <div>
            <h1 className="text-xl lg:text-card-title font-bold text-foreground mb-6 font-heading">Welcome back, Dr. Kamau</h1>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
              {[
                { label: "CPD Points (2024)", value: "14 / 20", color: "text-primary", icon: TrendingUp, progress: 70 },
                { label: "Events Registered", value: "3", color: "text-[#009688]", icon: Calendar, progress: null },
                { label: "Publications Read", value: "8", color: "text-[#43A047]", icon: BookOpen, progress: null },
                { label: "Membership Status", value: "Active", color: "text-[#43A047]", icon: Shield, progress: null },
              ].map((card, i) => {
                const Icon = card.icon;
                return (
                  <div key={i} className="bg-white rounded-2xl p-6 border border-border shadow-card">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-muted-foreground">{card.label}</span>
                      <Icon className={`w-4 h-4 ${card.color}`} />
                    </div>
                    <div className={`text-2xl font-bold ${card.color} font-heading`}>{card.value}</div>
                    {card.progress && (
                      <div className="mt-2 h-1 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: `${card.progress}%` }} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="bg-white rounded-2xl border border-border p-5">
                <h3 className="font-semibold text-foreground mb-4 text-sm">Upcoming Registered Events</h3>
                <div className="space-y-3">
                  {[
                    { name: "Haematology CPD Workshop", date: "Jul 20, 2024", loc: "Nairobi" },
                    { name: "AI in Histopathology Webinar", date: "Aug 3, 2024", loc: "Online" },
                    { name: "Annual Scientific Conference", date: "Sep 12–14, 2024", loc: "Mombasa" },
                  ].map((ev, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-muted/50">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0"><Calendar className="w-4 h-4 text-primary" /></div>
                      <div>
                        <div className="text-sm font-medium text-foreground">{ev.name}</div>
                        <div className="text-xs text-muted-foreground">{ev.date} · {ev.loc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-border p-5">
                <h3 className="font-semibold text-foreground mb-4 text-sm">Recent Notifications</h3>
                <div className="space-y-3">
                  {[
                    { msg: "Membership renewal due in 45 days.", time: "2 hrs ago", type: "warning" },
                    { msg: "CPD certificate for Malaria Workshop issued.", time: "Yesterday", type: "success" },
                    { msg: "New EAJCP issue available for download.", time: "3 days ago", type: "info" },
                  ].map((n, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-muted/50">
                      <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${n.type === "warning" ? "bg-yellow-500" : n.type === "success" ? "bg-[#43A047]" : "bg-primary"}`} />
                      <div>
                        <div className="text-sm text-foreground">{n.msg}</div>
                        <div className="text-xs text-muted-foreground">{n.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {section === "profile" && (
          <div>
            <h1 className="text-xl lg:text-card-title font-bold text-foreground mb-6 font-heading">My Profile</h1>
            <div className="bg-white rounded-2xl border border-border p-8 max-w-2xl">
              <div className="flex items-center gap-5 mb-8">
                <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center text-white text-2xl font-bold">DK</div>
                <div>
                  <h2 className="text-xl font-bold text-foreground">Dr. Daniel Kamau</h2>
                  <p className="text-muted-foreground text-sm">KACP Full Member · KACP/2019/001234</p>
                  <button className="mt-1.5 text-xs text-primary font-medium">Change Photo</button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-5">
                {[
                  { label: "Specialty", value: "Clinical Biochemistry" },
                  { label: "Institution", value: "Kenyatta National Hospital" },
                  { label: "Email", value: "d.kamau@knh.or.ke" },
                  { label: "Phone", value: "+254 722 456 789" },
                  { label: "KMPDC Number", value: "KMPDC/MLS/04521" },
                  { label: "Member Since", value: "January 2019" },
                ].map(f => (
                  <div key={f.label}>
                    <div className="text-xs text-muted-foreground mb-0.5">{f.label}</div>
                    <div className="text-sm font-medium text-foreground">{f.value}</div>
                  </div>
                ))}
              </div>
              <button className="mt-6 px-6 py-2.5 bg-primary text-white text-sm font-medium rounded-xl hover:bg-primary/90 transition-colors">Edit Profile</button>
            </div>
          </div>
        )}

        {section === "certificates" && (
          <div>
            <h1 className="text-xl lg:text-card-title font-bold text-foreground mb-6 font-heading">My Certificates</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { name: "KACP Annual Membership Certificate 2024", issued: "Jan 1, 2024", points: null },
                { name: "Malaria RDT Workshop — CPD Certificate", issued: "Mar 15, 2024", points: "5 CPD" },
                { name: "Haematology Update Seminar", issued: "May 22, 2024", points: "5 CPD" },
                { name: "Annual Conference 2023 — Attendance", issued: "Sep 20, 2023", points: "10 CPD" },
              ].map((cert, i) => (
                <div key={i} className="bg-white rounded-2xl border border-border p-5 flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-foreground">{cert.name}</div>
                    <div className="text-xs text-muted-foreground">{cert.issued}{cert.points ? ` · ${cert.points}` : ""}</div>
                  </div>
                  <button className="shrink-0 px-3 py-1.5 bg-muted hover:bg-primary hover:text-white rounded-lg text-xs font-medium transition-colors flex items-center gap-1">
                    <Download className="w-3 h-3" />PDF
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {!["overview", "profile", "certificates"].includes(section) && (
          <div>
            <h1 className="text-xl lg:text-card-title font-bold text-foreground mb-6 font-heading">{sidebarItems.find(s => s.id === section)?.label}</h1>
            <div className="bg-white rounded-2xl border border-border p-12 text-center">
              {(() => { const item = sidebarItems.find(s => s.id === section); const Icon = item?.icon || Bell; return <Icon className="w-10 h-10 text-muted-foreground mx-auto mb-3" />; })()}
              <p className="text-muted-foreground text-sm">Content for this section is available to logged-in members.</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

// ─── EVENTS PAGE ──────────────────────────────────────────────────────────────

function EventsPage() {
  const [registered, setRegistered] = useState<number[]>([]);

  const events = [
    { title: "42nd Annual Scientific Conference", date: "September 12–14, 2024", location: "Sarova Whitesands, Mombasa", type: "Conference", fee: "KES 25,000 (Members)", cpd: "10 CPD Points", desc: "Kenya's premier annual gathering for clinical pathologists and laboratory scientists. Theme: 'Precision Diagnostics for Universal Health Coverage.' Features 40+ speakers, 120+ presentations, and pre-conference workshops.", img: "1540575467537-af43a0bc6cd4" },
    { title: "CPD Workshop: Haematology Update 2024", date: "July 20, 2024", location: "Kenya Medical Training College, Nairobi", type: "Workshop", fee: "KES 3,000 (Members)", cpd: "5 CPD Points", desc: "Full-day workshop covering current approaches to haematological malignancies, flow cytometry updates, and the management of anaemia in the East African clinical context.", img: "1579165466741-7f35e4755660" },
    { title: "Webinar: AI Applications in Histopathology", date: "August 3, 2024", location: "Online (Zoom)", type: "Webinar", fee: "Free (Members)", cpd: "2 CPD Points", desc: "A 2-hour expert webinar exploring practical application of AI tools in histopathology and cytopathology workflows, with live demonstration of available platforms.", img: "1532187863486-abf9dbad1b69" },
    { title: "EQA Scheme Annual Review Workshop", date: "October 5, 2024", location: "Strathmore Business School, Nairobi", type: "Workshop", fee: "KES 5,000 (Members)", cpd: "5 CPD Points", desc: "Annual review of Kenya's External Quality Assessment Scheme proficiency testing data, laboratory performance trends, and corrective action strategies.", img: "1576091160399-112ba8d25d1d" },
  ];

  return (
    <div className="pt-16">
      <Helmet><title>Events | KACP</title><meta name="description" content="KACP conferences, CPD workshops, and webinars for clinical pathologists and laboratory scientists in East Africa. Register for upcoming professional development events." /></Helmet>
      <div className="relative py-24 bg-[#003d6b]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-white/50 text-xs mb-3">Home / Events</div>
          <h1 className="text-4xl lg:text-page-heading font-bold text-white mb-4 font-heading">Events</h1>
          <p className="text-white/65 text-lg">Conferences, workshops, and webinars advancing professional development.</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {events.map((ev, i) => (
          <div key={i} className="bg-white rounded-2xl border border-border overflow-hidden shadow-card hover:shadow-card-hover transition-shadow">
            <div className="bg-muted h-48 overflow-hidden">
              <img src={`https://images.unsplash.com/photo-${ev.img}?w=700&h=300&fit=crop&auto=format`} alt={ev.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-bold rounded-md">{ev.type}</span>
                <span className="text-xs text-muted-foreground font-medium">{ev.cpd}</span>
              </div>
              <h3 className="font-bold text-lg text-foreground mb-2 leading-snug">{ev.title}</h3>
              <div className="flex items-center gap-1.5 text-muted-foreground text-xs mb-1"><Calendar className="w-3.5 h-3.5" />{ev.date}</div>
              <div className="flex items-center gap-1.5 text-muted-foreground text-xs mb-3"><MapPin className="w-3.5 h-3.5" />{ev.location}</div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">{ev.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-primary">{ev.fee}</span>
                <button
                  onClick={() => setRegistered(r => r.includes(i) ? r : [...r, i])}
                  className={`px-5 py-2.5 text-sm font-semibold rounded-xl transition-all ${registered.includes(i) ? "bg-[#43A047] text-white" : "bg-primary text-white hover:bg-primary/90"}`}>
                  {registered.includes(i) ? "✓ Registered" : "Register Now"}
                </button>
              </div>
              {registered.includes(i) && (
                <div className="mt-3 p-3 bg-[#43A047]/10 rounded-xl border border-[#43A047]/25 text-xs text-muted-foreground">
                  A confirmation link has been sent to your member email. Payment via M-Pesa, bank transfer, or card.
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── PUBLICATIONS PAGE ────────────────────────────────────────────────────────

function PublicationsPage() {
  const [search, setSearch] = useState("");
  const [year, setYear] = useState("All");
  const [type, setType] = useState("All");

  const pubs = [
    { title: "East African Journal of Clinical Pathology — Vol. 12, Issue 2", type: "Journal", year: "2024", authors: "Various Authors", desc: "Molecular diagnostics in TB, flow cytometry advances, and laboratory management in resource-limited settings.", img: "1532187863486-abf9dbad1b69" },
    { title: "National Guidelines for Malaria Rapid Diagnostic Testing", type: "Guideline", year: "2024", authors: "KACP Technical Committee", desc: "Updated national guidelines for RDT use with quality assurance procedures and data recording requirements.", img: "1579165466741-7f35e4755660" },
    { title: "East African Journal of Clinical Pathology — Vol. 12, Issue 1", type: "Journal", year: "2024", authors: "Various Authors", desc: "Special issue on COVID-19 diagnostics — lessons learned and future laboratory preparedness in East Africa.", img: "1576091160399-112ba8d25d1d" },
    { title: "Laboratory Workforce Strategy: A Position Paper", type: "White Paper", year: "2023", authors: "Prof. David Mwangi et al.", desc: "KACP's position on training, retention, and career progression for laboratory professionals in Kenya.", img: "1582750433449-648ed127bb54" },
    { title: "EQA Scheme National Performance Report 2023", type: "Report", year: "2023", authors: "KACP EQA Programme", desc: "Annual proficiency testing results from 347 participating laboratories across all 47 Kenyan counties.", img: "1582719471384-894fbb16e074" },
    { title: "East African Journal of Clinical Pathology — Vol. 11, Issue 2", type: "Journal", year: "2023", authors: "Various Authors", desc: "AMR diagnostics, cervical cancer screening, and newborn screening programme evaluations.", img: "1559757148-5c350d0d3c56" },
  ];

  const filtered = pubs.filter(p =>
    (year === "All" || p.year === year) &&
    (type === "All" || p.type === type) &&
    (!search || p.title.toLowerCase().includes(search.toLowerCase()) || p.authors.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="pt-16">
      <Helmet><title>Publications | KACP</title><meta name="description" content="Browse the East African Journal of Clinical Pathology, KACP clinical guidelines, white papers, and research reports. Download publications from the Kenya Association of Clinical Pathologists." /></Helmet>
      <div className="relative py-24 bg-[#003d6b]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-white/50 text-xs mb-3">Home / Publications</div>
          <h1 className="text-4xl lg:text-page-heading font-bold text-white mb-4 font-heading">Publications</h1>
          <p className="text-white/65 text-lg">Journals, guidelines, white papers, and research reports.</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input type="text" placeholder="Search publications..." value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2.5 bg-white rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm" />
          </div>
          <select value={year} onChange={e => setYear(e.target.value)} className="px-4 py-2.5 bg-white rounded-xl border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30">
            {["All", "2024", "2023", "2022"].map(y => <option key={y}>{y}</option>)}
          </select>
          <select value={type} onChange={e => setType(e.target.value)} className="px-4 py-2.5 bg-white rounded-xl border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30">
            {["All", "Journal", "Guideline", "White Paper", "Report"].map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <FileText className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground text-sm">No publications found matching your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((pub, i) => (
              <div key={i} className="bg-white rounded-2xl border border-border overflow-hidden shadow-card hover:shadow-card-hover transition-shadow group">
                <div className="bg-muted h-40 overflow-hidden">
                  <img src={`https://images.unsplash.com/photo-${pub.img}?w=500&h=250&fit=crop&auto=format`} alt={pub.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-bold rounded-md uppercase">{pub.type}</span>
                    <span className="text-xs text-muted-foreground">{pub.year}</span>
                  </div>
                  <h3 className="font-bold text-sm text-foreground mb-1 leading-snug">{pub.title}</h3>
                  <div className="text-xs text-muted-foreground mb-2">{pub.authors}</div>
                  <p className="text-muted-foreground text-xs leading-relaxed mb-4 line-clamp-2">{pub.desc}</p>
                  <button className="w-full py-2 bg-primary/8 hover:bg-primary text-primary hover:text-white text-sm font-medium rounded-xl transition-colors flex items-center justify-center gap-1.5">
                    <Download className="w-3.5 h-3.5" />Download PDF
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── NEWS PAGE ────────────────────────────────────────────────────────────────

function NewsPage() {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");

  const categories = ["All", "Research", "Events", "Policy", "Awards", "International"];
  const articles = [
    { cat: "Research", date: "June 20, 2024", title: "KACP Releases Updated National Guidelines for Malaria Rapid Diagnostic Testing", excerpt: "Updated guidelines align Kenyan laboratory practice with WHO 2023 recommendations, incorporating emerging resistance patterns and new-generation RDTs.", img: "1579165466741-7f35e4755660", featured: true },
    { cat: "Events", date: "June 15, 2024", title: "42nd Annual Scientific Conference: Call for Abstracts Now Open", excerpt: "Submissions invited for oral and poster presentations at Kenya's premier annual pathology conference in Mombasa, September 2024.", img: "1540575467537-af43a0bc6cd4", featured: false },
    { cat: "Policy", date: "June 10, 2024", title: "KACP Meets Ministry of Health on Laboratory Workforce Strategy 2024–2030", excerpt: "Council members held a productive engagement with the Cabinet Secretary addressing the critical shortage of clinical biochemists in public hospitals.", img: "1576091160399-112ba8d25d1d", featured: false },
    { cat: "Awards", date: "May 30, 2024", title: "Prof. Amina Odhiambo Receives IACP Distinguished Service Award", excerpt: "KACP congratulates Prof. Odhiambo on this prestigious international recognition for contributions to clinical haematology in sub-Saharan Africa.", img: "1573496359142-b8d87734a5a2", featured: false },
    { cat: "International", date: "May 22, 2024", title: "KACP Signs MOU with Royal College of Pathologists for Fellowship Exchange", excerpt: "The agreement enables up to 10 Kenyan pathologists annually to undertake short-term observerships at leading NHS laboratories across the UK.", img: "1582750433449-648ed127bb54", featured: false },
    { cat: "Research", date: "May 15, 2024", title: "New Study: Cervical Cancer Screening Uptake in Rural Kenya", excerpt: "KACP-affiliated researchers from six counties report on HPV DNA testing uptake and barriers to implementation in rural health facilities.", img: "1532187863486-abf9dbad1b69", featured: false },
  ];

  const filtered = articles.filter(a => (cat === "All" || a.cat === cat) && (!search || a.title.toLowerCase().includes(search.toLowerCase())));
  const featured = filtered.find(a => a.featured) || filtered[0];
  const rest = filtered.filter(a => a !== featured);

  return (
    <div className="pt-16">
      <Helmet><title>News &amp; Updates | KACP</title><meta name="description" content="KACP announcements, research highlights, and pathology sector news from the Kenya Association of Clinical Pathologists." /></Helmet>
      <div className="relative py-24 bg-[#003d6b]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-white/50 text-xs mb-3">Home / News</div>
          <h1 className="text-4xl lg:text-page-heading font-bold text-white mb-4 font-heading">News &amp; Updates</h1>
          <p className="text-white/65 text-lg">KACP announcements, research highlights, and pathology sector news.</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex flex-col sm:flex-row gap-3 mb-8 items-start sm:items-center">
          <div className="flex gap-2 flex-wrap">
            {categories.map(c => (
              <button key={c} onClick={() => setCat(c)}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${cat === c ? "bg-primary text-white" : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"}`}>
                {c}
              </button>
            ))}
          </div>
          <div className="sm:ml-auto relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input type="text" placeholder="Search articles..." value={search} onChange={e => setSearch(e.target.value)} className="pl-10 pr-4 py-2 bg-white rounded-xl border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 w-52" />
          </div>
        </div>

        {featured && (
          <div className="bg-white rounded-2xl border border-border overflow-hidden mb-8 grid grid-cols-1 md:grid-cols-2">
            <div className="bg-muted min-h-64 overflow-hidden">
              <img src={`https://images.unsplash.com/photo-${featured.img}?w=700&h=450&fit=crop&auto=format`} alt={featured.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-8 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-3">
                <span className="px-3 py-1 bg-primary text-white text-xs font-bold rounded-full">Featured</span>
                <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-bold rounded-md">{featured.cat}</span>
              </div>
              <h2 className="text-xl lg:text-card-title font-bold text-foreground mb-3 leading-snug font-heading">{featured.title}</h2>
              <p className="text-muted-foreground leading-relaxed mb-3 text-sm">{featured.excerpt}</p>
              <div className="text-muted-foreground text-xs mb-4">{featured.date}</div>
              <button className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all">
                Read Article <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((a, i) => (
            <article key={i} className="bg-white rounded-2xl border border-border overflow-hidden shadow-card hover:shadow-card-hover transition-shadow group cursor-pointer">
              <div className="bg-muted h-48 overflow-hidden">
                <img src={`https://images.unsplash.com/photo-${a.img}?w=500&h=300&fit=crop&auto=format`} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-bold rounded-md uppercase">{a.cat}</span>
                  <span className="text-xs text-muted-foreground">{a.date}</span>
                </div>
                <h3 className="font-bold text-sm text-foreground mb-2 leading-snug group-hover:text-primary transition-colors">{a.title}</h3>
                <p className="text-muted-foreground text-xs leading-relaxed line-clamp-3">{a.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── CONTACT PAGE ─────────────────────────────────────────────────────────────

function ContactPage() {
  return (
    <div className="pt-16">
      <Helmet><title>Contact Us | KACP</title><meta name="description" content="Contact the Kenya Association of Clinical Pathologists secretariat in Nairobi. Phone, email, and office hours for membership enquiries, events, publications, and media." /></Helmet>
      <div className="relative py-24 bg-[#003d6b]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-white/50 text-xs mb-3">Home / Contact</div>
          <h1 className="text-4xl lg:text-page-heading font-bold text-white mb-4 font-heading">Contact Us</h1>
          <p className="text-white/65 text-lg">Reach our Secretariat — we are here to help.</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-xl lg:text-card-title font-bold text-foreground mb-6 font-heading">Send us a Message</h2>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-sm font-medium text-foreground mb-1.5">Name</label><input type="text" placeholder="Your full name" className="w-full px-4 py-2.5 bg-muted rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm" /></div>
              <div><label className="block text-sm font-medium text-foreground mb-1.5">Email</label><input type="email" placeholder="your@email.com" className="w-full px-4 py-2.5 bg-muted rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm" /></div>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Subject</label>
              <select className="w-full px-4 py-2.5 bg-muted rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm appearance-none">
                {["Membership Enquiry", "Events & CPD", "Publications", "Media & Press", "General Enquiry"].map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Message</label>
              <textarea rows={5} placeholder="Your message..." className="w-full px-4 py-2.5 bg-muted rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm resize-none" />
            </div>
            <button className="w-full py-3.5 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-colors">Send Message</button>
          </div>
        </div>
        <div>
          <h2 className="text-xl lg:text-card-title font-bold text-foreground mb-6 font-heading">Secretariat</h2>
          <div className="bg-muted rounded-2xl h-52 mb-6 overflow-hidden relative border border-border">
            <img src="https://images.unsplash.com/photo-1598944999574-b2a6e2e7c2b1?w=700&h=300&fit=crop&auto=format" alt="Nairobi Upper Hill" className="w-full h-full object-cover opacity-50" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-lg">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <span className="text-sm font-semibold text-foreground bg-white/90 px-3 py-1 rounded-full shadow">Upper Hill, Nairobi</span>
              <span className="text-xs text-muted-foreground bg-white/80 px-2 py-0.5 rounded-full">Interactive map coming soon</span>
            </div>
          </div>
          <div className="space-y-3">
            {[
              { icon: MapPin, label: "Address", value: "Upper Hill Medical Centre, Hospital Road, Nairobi, Kenya" },
              { icon: Phone, label: "Phone", value: "+254 20 2722 545 / +254 722 400 200" },
              { icon: Mail, label: "Email", value: "info@kacp.or.ke" },
              { icon: Clock, label: "Office Hours", value: "Monday – Friday, 8:00 AM – 5:00 PM EAT" },
            ].map((d, i) => {
              const Icon = d.icon;
              return (
                <div key={i} className="flex items-start gap-4 p-6 bg-muted/60 rounded-xl shadow-card">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0"><Icon className="w-4 h-4 text-primary" /></div>
                  <div>
                    <div className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wide mb-0.5">{d.label}</div>
                    <div className="text-sm font-medium text-foreground">{d.value}</div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-5">
            <div className="text-sm font-semibold text-foreground mb-2">Follow KACP</div>
            <div className="flex gap-2">
              {["Twitter / X", "LinkedIn", "Facebook", "YouTube"].map(s => (
                <button key={s} className="px-3 py-2 bg-muted hover:bg-primary hover:text-white rounded-lg text-xs font-medium transition-colors text-muted-foreground">{s}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── ADMIN DASHBOARD ──────────────────────────────────────────────────────────

function AdminPage() {
  const [section, setSection] = useState("dashboard");

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "members", label: "Manage Members", icon: Users },
    { id: "events", label: "Manage Events", icon: Calendar },
    { id: "publications", label: "Publications", icon: BookOpen },
    { id: "news", label: "News & Content", icon: Newspaper },
    { id: "sms", label: "Bulk SMS", icon: MessageSquare },
    { id: "analytics", label: "Analytics", icon: BarChart2 },
    { id: "users", label: "User Management", icon: User },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const members = [
    { name: "Dr. Amina Odhiambo", id: "KACP/2018/000821", cat: "Fellow", status: "Active", paid: "Jan 2025" },
    { name: "Dr. Julius Kariuki", id: "KACP/2020/001122", cat: "Full Member", status: "Active", paid: "Feb 2025" },
    { name: "Ms. Grace Mutua", id: "KACP/2022/001567", cat: "Associate", status: "Pending", paid: "—" },
    { name: "Dr. Samuel Otieno", id: "KACP/2015/000344", cat: "Fellow", status: "Active", paid: "Jan 2025" },
    { name: "Dr. Wanjiku Kamau", id: "KACP/2019/000978", cat: "Full Member", status: "Expired", paid: "Dec 2023" },
    { name: "Dr. Peter Njoroge", id: "KACP/2017/000601", cat: "Fellow", status: "Active", paid: "Jan 2025" },
  ];

  const barData = [180, 210, 195, 240, 220, 280];
  const barMax = Math.max(...barData);

  return (
    <div className="pt-16 min-h-screen bg-muted/30 flex">
      <Helmet><title>Admin Dashboard | KACP</title><meta name="description" content="KACP administration panel for managing members, events, publications, and content." /><meta name="robots" content="noindex, nofollow" /></Helmet>
      <aside className="hidden md:flex flex-col w-60 bg-foreground fixed top-16 h-[calc(100vh-4rem)] overflow-y-auto">
        <div className="p-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Activity className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="text-white text-xs font-bold">KACP Admin</div>
              <div className="text-white/35 text-[10px]">Super Administrator</div>
            </div>
          </div>
        </div>
        <nav className="p-3 space-y-0.5 flex-1">
          {menuItems.map(item => {
            const Icon = item.icon;
            return (
              <button key={item.id} onClick={() => setSection(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${section === item.id ? "bg-primary text-white" : "text-white/45 hover:bg-white/8 hover:text-white"}`}>
                <Icon className="w-4 h-4" />{item.label}
              </button>
            );
          })}
        </nav>
        <div className="p-3 border-t border-white/10">
          <div className="text-white/25 text-[10px] px-3">KACP Admin v2.4.1 · June 2024</div>
        </div>
      </aside>

      <main className="flex-1 md:ml-60 p-8">
        {section === "dashboard" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-xl lg:text-card-title font-bold text-foreground font-heading">Admin Dashboard</h1>
              <div className="text-xs text-muted-foreground">Updated: Jun 30, 2024 · 09:14 AM EAT</div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
              {[
                { label: "Total Members", value: "2,412", change: "+34 this month", color: "text-primary", icon: Users },
                { label: "Active Events", value: "4", change: "2 upcoming", color: "text-[#009688]", icon: Calendar },
                { label: "Revenue (Jun)", value: "KES 482K", change: "+12% vs May", color: "text-[#43A047]", icon: TrendingUp },
                { label: "Pending Approvals", value: "17", change: "12 members, 5 events", color: "text-yellow-600", icon: Clock },
              ].map((card, i) => {
                const Icon = card.icon;
                return (
                  <div key={i} className="bg-white rounded-2xl p-6 border border-border shadow-card">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-muted-foreground">{card.label}</span>
                      <Icon className={`w-4 h-4 ${card.color}`} />
                    </div>
                    <div className={`text-2xl font-bold mb-0.5 ${card.color} font-heading`}>{card.value}</div>
                    <div className="text-xs text-muted-foreground">{card.change}</div>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="lg:col-span-2 bg-white rounded-2xl border border-border p-5">
                <h3 className="font-semibold text-foreground mb-5 text-sm">New Membership Registrations — 2024</h3>
                <div className="flex items-end gap-2 h-28">
                  {barData.map((h, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                      <div className="text-[10px] text-muted-foreground">{h}</div>
                      <div className="w-full rounded-t-lg bg-primary transition-all" style={{ height: `${(h / barMax) * 80}px` }} />
                      <div className="text-[10px] text-muted-foreground">{["J","F","M","A","M","J"][i]}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-border p-5">
                <h3 className="font-semibold text-foreground mb-4 text-sm">Member Categories</h3>
                <div className="space-y-3">
                  {[
                    { cat: "Fellows", count: 312, total: 2412, color: "bg-primary" },
                    { cat: "Full Members", count: 1480, total: 2412, color: "bg-[#009688]" },
                    { cat: "Associates", count: 520, total: 2412, color: "bg-[#43A047]" },
                    { cat: "Students", count: 100, total: 2412, color: "bg-muted-foreground" },
                  ].map(row => (
                    <div key={row.cat}>
                      <div className="flex justify-between text-xs text-muted-foreground mb-1"><span>{row.cat}</span><span className="font-medium text-foreground">{row.count.toLocaleString()}</span></div>
                      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                        <div className={`h-full ${row.color} rounded-full`} style={{ width: `${(row.count / row.total) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {section === "members" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-xl lg:text-card-title font-bold text-foreground font-heading">Manage Members</h1>
              <button className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-primary/90 transition-colors">
                <Plus className="w-4 h-4" />Add Member
              </button>
            </div>
            <div className="bg-white rounded-2xl border border-border overflow-hidden">
              <div className="p-4 border-b border-border flex items-center gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input type="text" placeholder="Search by name, ID, or institution..." className="w-full pl-10 pr-4 py-2 bg-muted rounded-xl border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
                </div>
                <button className="flex items-center gap-2 px-3 py-2 bg-muted rounded-xl text-sm text-muted-foreground hover:text-foreground">
                  <Filter className="w-4 h-4" />Filter
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-muted/30">
                      {["Name", "Member ID", "Category", "Status", "Paid Until", "Actions"].map(h => (
                        <th key={h} className="px-4 py-3 text-left text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {members.map((m, i) => (
                      <tr key={i} className="border-b border-border/50 hover:bg-muted/20 transition-colors">
                        <td className="px-4 py-3 text-sm font-semibold text-foreground">{m.name}</td>
                        <td className="px-4 py-3 text-sm text-muted-foreground" style={{ fontFamily: "monospace" }}>{m.id}</td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">{m.cat}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${m.status === "Active" ? "bg-green-100 text-green-700" : m.status === "Pending" ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-600"}`}>
                            {m.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">{m.paid}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1.5">
                            <button className="p-1.5 text-muted-foreground hover:text-primary rounded-lg hover:bg-muted transition-colors"><Eye className="w-3.5 h-3.5" /></button>
                            <button className="p-1.5 text-muted-foreground hover:text-primary rounded-lg hover:bg-muted transition-colors"><Edit className="w-3.5 h-3.5" /></button>
                            <button className="p-1.5 text-muted-foreground hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="p-4 border-t border-border flex items-center justify-between">
                <div className="text-xs text-muted-foreground">Showing 6 of 2,412 members</div>
                <div className="flex gap-1.5">
                  {[1,2,3,"...","242"].map((p, i) => (
                    <button key={i} className={`w-7 h-7 rounded-lg text-xs font-medium ${p === 1 ? "bg-primary text-white" : "bg-muted text-muted-foreground hover:bg-primary/10"}`}>{p}</button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {!["dashboard", "members"].includes(section) && (
          <div>
            <h1 className="text-xl lg:text-card-title font-bold text-foreground mb-6 font-heading">{menuItems.find(m => m.id === section)?.label}</h1>
            <div className="bg-white rounded-2xl border border-border p-12 text-center">
              {(() => { const item = menuItems.find(m => m.id === section); const Icon = item?.icon || Settings; return <Icon className="w-10 h-10 text-muted-foreground mx-auto mb-4" />; })()}
              <p className="text-muted-foreground text-sm max-w-sm mx-auto">
                This admin module displays management tools and data for <strong>{menuItems.find(m => m.id === section)?.label}</strong>.
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

// ─── ROOT APP ─────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/membership" element={<MembershipPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/publications" element={<PublicationsPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
        <FooterRouteWrapper />
      </div>
    </BrowserRouter>
  );
}

function FooterRouteWrapper() {
  const pathname = window.location.pathname;
  if (pathname === "/dashboard" || pathname === "/admin") return null;
  return <Footer />;
}
