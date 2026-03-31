import { useState, useEffect, useRef } from "react";

const useIntersection = (threshold = 0.15) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
};

const AnimatedCounter = ({ target, suffix = "", duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const [ref, visible] = useIntersection();
  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [visible, target, duration]);
  return <span ref={ref}>{count}{suffix}</span>;
};

const Logo = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="44" height="44" rx="10" fill="url(#logoGrad)"/>
    <defs>
      <linearGradient id="logoGrad" x1="0" y1="0" x2="44" y2="44">
        <stop offset="0%" stopColor="#3B6EF8"/>
        <stop offset="100%" stopColor="#FF5F1F"/>
      </linearGradient>
    </defs>
    <text x="6" y="32" fontFamily="monospace" fontSize="22" fontWeight="900" fill="white">EM</text>
  </svg>
);

const services = [
  { icon: "📈", title: "App Store Optimization", desc: "Dominate search rankings with data-driven ASO strategies that convert browsers into loyal users.", color: "#3B6EF8" },
  { icon: "🎯", title: "Paid User Acquisition", desc: "Precision-targeted campaigns across Meta, Google, TikTok & Apple Search Ads that maximize ROAS.", color: "#FF5F1F" },
  { icon: "🔁", title: "Retention & Lifecycle", desc: "Boost LTV with smart push, email, and in-app messaging flows engineered to keep users coming back.", color: "#8B5CF6" },
  { icon: "📊", title: "Growth Analytics", desc: "Real-time dashboards, cohort analysis, and attribution modelling to make every decision data-backed.", color: "#10B981" },
  { icon: "🎬", title: "Creative Studio", desc: "Scroll-stopping ad creatives, store screenshots, and video ads made by mobile-native designers.", color: "#F59E0B" },
  { icon: "🚀", title: "Launch Strategy", desc: "Full go-to-market playbooks for new apps — from beta testing to top-chart launch moments.", color: "#EC4899" },
];

const stats = [
  { value: 300, suffix: "+", label: "Apps Grown" },
  { value: 4, suffix: "B+", label: "Installs Driven" },
  { value: 98, suffix: "%", label: "Client Retention" },
  { value: 12, suffix: "x", label: "Avg ROAS" },
];

const testimonials = [
  { name: "Sarah Chen", role: "Head of Growth, Finova", text: "Evermob took us from 50K to 2M MAU in 8 months. Their ASO + UA combo is genuinely unmatched.", avatar: "SC" },
  { name: "Marcus Williams", role: "CEO, FitLoop", text: "We tried 3 agencies before Evermob. Night and day difference. CPI dropped 60% in the first month.", avatar: "MW" },
  { name: "Priya Kapoor", role: "CMO, SpendSmart", text: "Their creative team produces ads that actually feel native. Our CTR went up 4x after the rebrand.", avatar: "PK" },
];

const navLinks = ["Services", "Results", "Process", "Testimonials", "Contact"];

export default function Evermob() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onMouse = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMouse);
    return () => window.removeEventListener("mousemove", onMouse);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial(p => (p + 1) % testimonials.length), 4000);
    return () => clearInterval(t);
  }, []);

  const scrollTo = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); };

  const [s1, v1] = useIntersection();
  const [s2, v2] = useIntersection();
  const [s3, v3] = useIntersection();
  const [s4, v4] = useIntersection();
  const [s5, v5] = useIntersection();

  return (
    <div style={{ fontFamily: "'Syne', 'DM Sans', sans-serif", background: "#050508", color: "#F0F0F5", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #050508; }
        ::-webkit-scrollbar-thumb { background: #3B6EF8; border-radius: 4px; }
        
        @keyframes fadeUp { from { opacity:0; transform:translateY(40px); } to { opacity:1; transform:translateY(0); } }
        @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
        @keyframes slideInLeft { from { opacity:0; transform:translateX(-60px); } to { opacity:1; transform:translateX(0); } }
        @keyframes slideInRight { from { opacity:0; transform:translateX(60px); } to { opacity:1; transform:translateX(0); } }
        @keyframes pulse { 0%,100% { transform:scale(1); } 50% { transform:scale(1.04); } }
        @keyframes float { 0%,100% { transform:translateY(0px); } 50% { transform:translateY(-16px); } }
        @keyframes rotateSlow { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }
        @keyframes gradShift { 0%,100% { background-position:0% 50%; } 50% { background-position:100% 50%; } }
        @keyframes shimmer { 0% { background-position:-200% 0; } 100% { background-position:200% 0; } }
        @keyframes blink { 0%,100% { opacity:1; } 50% { opacity:0; } }
        @keyframes orb1 { 0%,100%{transform:translate(0,0) scale(1);} 33%{transform:translate(80px,-60px) scale(1.2);} 66%{transform:translate(-40px,80px) scale(0.9);} }
        @keyframes orb2 { 0%,100%{transform:translate(0,0) scale(1);} 33%{transform:translate(-60px,80px) scale(0.8);} 66%{transform:translate(100px,-40px) scale(1.1);} }
        @keyframes orb3 { 0%,100%{transform:translate(0,0);} 50%{transform:translate(-80px,-80px);} }
        @keyframes cardHover { to { transform:translateY(-8px); box-shadow: 0 24px 60px rgba(59,110,248,0.25); } }
        @keyframes lineGrow { from{width:0;} to{width:100%;} }
        @keyframes countUp { from{opacity:0;transform:scale(0.7);} to{opacity:1;transform:scale(1);} }
        @keyframes typewriter { from{width:0;} to{width:100%;} }
        @keyframes borderGlow { 0%,100%{border-color:rgba(59,110,248,0.3);box-shadow:0 0 0 rgba(59,110,248,0);} 50%{border-color:rgba(59,110,248,0.8);box-shadow:0 0 20px rgba(59,110,248,0.3);} }
        @keyframes tagFloat { 0%,100%{transform:translateY(0) rotate(-2deg);} 50%{transform:translateY(-8px) rotate(2deg);} }

        .nav-link { position:relative; cursor:pointer; transition:color 0.3s; }
        .nav-link::after { content:''; position:absolute; bottom:-4px; left:0; width:0; height:2px; background:linear-gradient(90deg,#3B6EF8,#FF5F1F); transition:width 0.3s; border-radius:2px; }
        .nav-link:hover { color:#3B6EF8; }
        .nav-link:hover::after { width:100%; }
        
        .service-card { transition:transform 0.4s cubic-bezier(0.23,1,0.32,1), box-shadow 0.4s; cursor:default; }
        .service-card:hover { transform:translateY(-10px) scale(1.02); }
        
        .btn-primary { position:relative; overflow:hidden; cursor:pointer; transition:all 0.3s; }
        .btn-primary::before { content:''; position:absolute; inset:0; background:linear-gradient(135deg,#FF5F1F,#3B6EF8); opacity:0; transition:opacity 0.3s; }
        .btn-primary:hover::before { opacity:1; }
        .btn-primary:hover { transform:translateY(-2px); box-shadow:0 12px 40px rgba(59,110,248,0.5); }
        .btn-primary span { position:relative; z-index:1; }
        
        .btn-outline { transition:all 0.3s; cursor:pointer; }
        .btn-outline:hover { background:rgba(59,110,248,0.15); border-color:#3B6EF8; transform:translateY(-2px); }
        
        .stat-card { transition:transform 0.3s, box-shadow 0.3s; }
        .stat-card:hover { transform:translateY(-6px); box-shadow:0 20px 50px rgba(59,110,248,0.2); }

        .glow-text { background: linear-gradient(135deg, #3B6EF8 0%, #8B5CF6 40%, #FF5F1F 100%); background-size:200% 200%; -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; animation: gradShift 4s ease infinite; }
        
        .hero-badge { animation: tagFloat 3s ease-in-out infinite; }
        .floating-card { animation: float 4s ease-in-out infinite; }
        .floating-card-2 { animation: float 4s ease-in-out infinite 1.5s; }
        
        .process-line::after { content:''; display:block; width:0; height:3px; background:linear-gradient(90deg,#3B6EF8,#FF5F1F); border-radius:2px; margin-top:8px; transition:width 1.2s ease; }
        .process-line.active::after { width:100%; }
        
        .noise-overlay { position:fixed; inset:0; pointer-events:none; z-index:999; opacity:0.03; background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }
        
        .cursor-follow { position:fixed; width:400px; height:400px; border-radius:50%; pointer-events:none; z-index:0; filter:blur(100px); background:radial-gradient(circle, rgba(59,110,248,0.12), transparent 70%); transition:transform 0.15s ease; }
        
        .testimonial-card { transition:all 0.5s cubic-bezier(0.23,1,0.32,1); }
        
        .grid-bg { background-image:linear-gradient(rgba(59,110,248,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(59,110,248,0.06) 1px, transparent 1px); background-size:60px 60px; }
      `}</style>

      {/* Cursor glow */}
      <div className="cursor-follow" style={{ transform: `translate(${mousePos.x - 200}px, ${mousePos.y - 200}px)` }} />
      <div className="noise-overlay" />

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 5%",
        background: scrolled ? "rgba(5,5,8,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(59,110,248,0.15)" : "none",
        transition: "all 0.4s",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: "72px",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer" }}>
          <Logo />
          <span style={{ fontSize: "20px", fontWeight: 800, fontFamily: "Syne", letterSpacing: "-0.5px" }}>
            Ever<span style={{ color: "#3B6EF8" }}>mob</span>
          </span>
        </div>

        <div style={{ display: "flex", gap: "36px", alignItems: "center" }} className="desktop-nav">
          {navLinks.map(link => (
            <span key={link} className="nav-link" onClick={() => scrollTo(link.toLowerCase())}
              style={{ fontSize: "14px", fontWeight: 500, color: "#B0B0C0", fontFamily: "DM Sans" }}>
              {link}
            </span>
          ))}
        </div>

        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <button className="btn-outline" onClick={() => scrollTo("contact")} style={{
            padding: "10px 20px", border: "1px solid rgba(255,255,255,0.15)", borderRadius: "8px",
            background: "transparent", color: "#F0F0F5", fontSize: "13px", fontWeight: 600, fontFamily: "Syne",
          }}>Login</button>
          <button className="btn-primary" onClick={() => scrollTo("contact")} style={{
            padding: "10px 22px", borderRadius: "8px", border: "none",
            background: "linear-gradient(135deg,#3B6EF8,#5B4EF8)", color: "white",
            fontSize: "13px", fontWeight: 700, fontFamily: "Syne",
          }}><span>Get Started</span></button>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" ref={heroRef} className="grid-bg" style={{
        minHeight: "100vh", display: "flex", alignItems: "center",
        padding: "80px 5% 60px", position: "relative", overflow: "hidden",
      }}>
        {/* BG orbs */}
        <div style={{ position:"absolute", top:"15%", right:"10%", width:"500px", height:"500px", borderRadius:"50%",
          background:"radial-gradient(circle,rgba(59,110,248,0.18),transparent 70%)", animation:"orb1 12s ease-in-out infinite", filter:"blur(60px)", pointerEvents:"none" }}/>
        <div style={{ position:"absolute", bottom:"10%", left:"5%", width:"400px", height:"400px", borderRadius:"50%",
          background:"radial-gradient(circle,rgba(255,95,31,0.14),transparent 70%)", animation:"orb2 15s ease-in-out infinite", filter:"blur(60px)", pointerEvents:"none" }}/>
        <div style={{ position:"absolute", top:"50%", left:"40%", width:"300px", height:"300px", borderRadius:"50%",
          background:"radial-gradient(circle,rgba(139,92,246,0.12),transparent 70%)", animation:"orb3 10s ease-in-out infinite", filter:"blur(50px)", pointerEvents:"none" }}/>

        <div style={{ maxWidth:"1200px", width:"100%", margin:"0 auto", display:"grid", gridTemplateColumns:"1fr 1fr", gap:"60px", alignItems:"center" }}>
          {/* Left */}
          <div>
            <div className="hero-badge" style={{
              display:"inline-flex", alignItems:"center", gap:"8px",
              padding:"8px 16px", borderRadius:"100px",
              border:"1px solid rgba(59,110,248,0.4)",
              background:"rgba(59,110,248,0.08)",
              fontSize:"12px", fontWeight:600, color:"#7BA8FF",
              marginBottom:"28px", fontFamily:"DM Sans",
              animation:"fadeIn 0.6s ease forwards, tagFloat 3s ease-in-out infinite 0.6s",
            }}>
              <span style={{ width:"6px", height:"6px", borderRadius:"50%", background:"#3B6EF8", display:"inline-block", animation:"pulse 2s infinite" }}/>
              Mobile Growth Experts
            </div>

            <h1 style={{ fontSize:"clamp(42px,5vw,72px)", fontWeight:800, lineHeight:1.05, marginBottom:"24px",
              fontFamily:"Syne", animation:"fadeUp 0.8s ease 0.2s both" }}>
              <span style={{ display:"block" }}>Grow Your</span>
              <span className="glow-text">Mobile App</span>
              <span style={{ display:"block" }}>to the Top.</span>
            </h1>

            <p style={{ fontSize:"16px", lineHeight:1.7, color:"#909099", maxWidth:"480px", marginBottom:"40px",
              fontFamily:"DM Sans", animation:"fadeUp 0.8s ease 0.4s both" }}>
              We combine paid acquisition, ASO, retention engineering, and creative production to scale mobile apps from thousands to millions of users — fast.
            </p>

            <div style={{ display:"flex", gap:"16px", flexWrap:"wrap", animation:"fadeUp 0.8s ease 0.6s both" }}>
              <button className="btn-primary" onClick={() => scrollTo("contact")} style={{
                padding:"16px 32px", borderRadius:"10px", border:"none",
                background:"linear-gradient(135deg,#3B6EF8,#5B4EF8)",
                color:"white", fontSize:"15px", fontWeight:700, fontFamily:"Syne",
                display:"flex", alignItems:"center", gap:"10px",
              }}>
                <span>Scale My App</span>
                <span style={{ fontSize:"18px" }}>→</span>
              </button>
              <button className="btn-outline" onClick={() => scrollTo("results")} style={{
                padding:"16px 32px", borderRadius:"10px", border:"1px solid rgba(255,255,255,0.15)",
                background:"transparent", color:"#F0F0F5", fontSize:"15px", fontWeight:600, fontFamily:"Syne",
              }}>See Results</button>
            </div>

            <div style={{ display:"flex", gap:"32px", marginTop:"48px", animation:"fadeUp 0.8s ease 0.8s both" }}>
              {[["4B+","Installs Driven"],["300+","Apps Scaled"],["12x","Avg ROAS"]].map(([val,label]) => (
                <div key={label}>
                  <div style={{ fontSize:"24px", fontWeight:800, fontFamily:"Syne", color:"#3B6EF8" }}>{val}</div>
                  <div style={{ fontSize:"11px", color:"#606070", fontFamily:"DM Sans", marginTop:"2px" }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — visual */}
          <div style={{ position:"relative", display:"flex", justifyContent:"center", animation:"fadeIn 1s ease 0.4s both" }}>
            {/* Main phone mockup */}
            <div className="floating-card" style={{
              width:"280px", height:"520px", borderRadius:"40px",
              background:"linear-gradient(145deg,#0F1021,#131428)",
              border:"2px solid rgba(59,110,248,0.25)",
              boxShadow:"0 40px 100px rgba(59,110,248,0.25), inset 0 1px 0 rgba(255,255,255,0.05)",
              position:"relative", overflow:"hidden",
              display:"flex", flexDirection:"column", padding:"24px 16px", gap:"12px",
            }}>
              {/* Phone notch */}
              <div style={{ width:"80px", height:"6px", borderRadius:"4px", background:"rgba(255,255,255,0.1)", margin:"0 auto 4px" }}/>
              {/* Chart area */}
              <div style={{ background:"rgba(59,110,248,0.08)", borderRadius:"16px", padding:"16px", flex:1 }}>
                <div style={{ fontSize:"11px", color:"#606080", fontFamily:"DM Sans" }}>Daily Installs</div>
                <div style={{ fontSize:"28px", fontWeight:800, color:"#3B6EF8", fontFamily:"Syne", margin:"4px 0" }}>+247%</div>
                <div style={{ display:"flex", alignItems:"flex-end", gap:"5px", height:"80px", marginTop:"12px" }}>
                  {[40,55,35,65,80,90,100].map((h,i) => (
                    <div key={i} style={{
                      flex:1, height:`${h}%`, borderRadius:"4px 4px 0 0",
                      background:`linear-gradient(180deg, rgba(59,110,248,${0.5+i*0.07}), rgba(59,110,248,0.2))`,
                      transition:"all 0.3s",
                    }}/>
                  ))}
                </div>
              </div>
              {/* Metric pills */}
              {[["🎯","CPI","$0.82"],["📱","MAU","2.4M"],["♻️","Retention","68%"]].map(([icon,label,val]) => (
                <div key={label} style={{
                  display:"flex", alignItems:"center", justifyContent:"space-between",
                  background:"rgba(255,255,255,0.04)", borderRadius:"12px", padding:"10px 14px",
                  border:"1px solid rgba(255,255,255,0.06)",
                }}>
                  <span style={{ fontSize:"14px" }}>{icon}</span>
                  <span style={{ fontSize:"11px", color:"#808090", fontFamily:"DM Sans" }}>{label}</span>
                  <span style={{ fontSize:"13px", fontWeight:700, color:"#F0F0F5", fontFamily:"Syne" }}>{val}</span>
                </div>
              ))}
            </div>

            {/* Floating badges */}
            <div className="floating-card-2" style={{
              position:"absolute", top:"30px", right:"-20px",
              background:"rgba(16,185,129,0.15)", border:"1px solid rgba(16,185,129,0.3)",
              borderRadius:"14px", padding:"12px 16px",
              backdropFilter:"blur(10px)",
            }}>
              <div style={{ fontSize:"11px", color:"#10B981", fontFamily:"DM Sans", fontWeight:600 }}>🚀 New High</div>
              <div style={{ fontSize:"16px", fontWeight:800, color:"white", fontFamily:"Syne" }}>$2.1M Revenue</div>
            </div>

            <div style={{
              position:"absolute", bottom:"60px", left:"-30px",
              background:"rgba(5,5,8,0.9)", border:"1px solid rgba(59,110,248,0.3)",
              borderRadius:"14px", padding:"12px 16px",
              backdropFilter:"blur(10px)", animation:"float 5s ease-in-out infinite 2s",
            }}>
              <div style={{ fontSize:"11px", color:"#7B8090", fontFamily:"DM Sans" }}>Store Rank</div>
              <div style={{ fontSize:"16px", fontWeight:800, color:"#3B6EF8", fontFamily:"Syne" }}>#1 Finance</div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section id="results" ref={s1} style={{ padding:"80px 5%", borderTop:"1px solid rgba(255,255,255,0.05)", borderBottom:"1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ maxWidth:"1200px", margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"24px" }}>
          {stats.map((stat, i) => (
            <div key={i} className="stat-card" style={{
              background:"rgba(255,255,255,0.03)", borderRadius:"20px", padding:"32px 24px", textAlign:"center",
              border:"1px solid rgba(255,255,255,0.06)",
              animation: v1 ? `fadeUp 0.6s ease ${i * 0.1}s both` : "none",
              opacity: v1 ? 1 : 0,
            }}>
              <div style={{ fontSize:"clamp(36px,4vw,52px)", fontWeight:800, fontFamily:"Syne", color:"#3B6EF8" }}>
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <div style={{ fontSize:"13px", color:"#606070", fontFamily:"DM Sans", marginTop:"8px", letterSpacing:"0.5px" }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" ref={s2} style={{ padding:"100px 5%" }}>
        <div style={{ maxWidth:"1200px", margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:"64px" }}>
            <div style={{ display:"inline-block", padding:"6px 16px", borderRadius:"100px",
              border:"1px solid rgba(255,95,31,0.3)", background:"rgba(255,95,31,0.08)",
              fontSize:"12px", fontWeight:600, color:"#FF8A5B", fontFamily:"DM Sans", marginBottom:"16px" }}>
              What We Do
            </div>
            <h2 style={{ fontSize:"clamp(32px,4vw,52px)", fontWeight:800, fontFamily:"Syne",
              animation: v2 ? "fadeUp 0.6s ease both" : "none", opacity: v2 ? 1 : 0 }}>
              Full-Stack <span className="glow-text">Growth Engine</span>
            </h2>
            <p style={{ color:"#606070", fontSize:"16px", fontFamily:"DM Sans", marginTop:"12px", maxWidth:"500px", margin:"12px auto 0" }}>
              Every lever you need to take your app from launch to market leader.
            </p>
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"20px" }}>
            {services.map((s, i) => (
              <div key={i} className="service-card" style={{
                background:"rgba(255,255,255,0.02)", borderRadius:"20px", padding:"32px 28px",
                border:"1px solid rgba(255,255,255,0.06)",
                boxShadow:"0 4px 20px rgba(0,0,0,0.3)",
                animation: v2 ? `fadeUp 0.6s ease ${i * 0.1}s both` : "none",
                opacity: v2 ? 1 : 0,
              }}>
                <div style={{
                  width:"52px", height:"52px", borderRadius:"14px", display:"flex", alignItems:"center", justifyContent:"center",
                  background:`${s.color}18`, fontSize:"24px", marginBottom:"20px",
                  border:`1px solid ${s.color}30`,
                }}>
                  {s.icon}
                </div>
                <h3 style={{ fontSize:"18px", fontWeight:700, fontFamily:"Syne", marginBottom:"10px" }}>{s.title}</h3>
                <p style={{ fontSize:"14px", color:"#707080", lineHeight:1.65, fontFamily:"DM Sans" }}>{s.desc}</p>
                <div style={{ marginTop:"20px", display:"flex", alignItems:"center", gap:"6px", color:s.color, fontSize:"13px", fontWeight:600, fontFamily:"Syne" }}>
                  Learn more <span>→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="process" ref={s3} style={{ padding:"100px 5%", background:"rgba(255,255,255,0.015)" }}>
        <div style={{ maxWidth:"1200px", margin:"0 auto", display:"grid", gridTemplateColumns:"1fr 1fr", gap:"80px", alignItems:"center" }}>
          <div>
            <div style={{ display:"inline-block", padding:"6px 16px", borderRadius:"100px",
              border:"1px solid rgba(139,92,246,0.3)", background:"rgba(139,92,246,0.08)",
              fontSize:"12px", fontWeight:600, color:"#A78BFA", fontFamily:"DM Sans", marginBottom:"16px" }}>
              How It Works
            </div>
            <h2 style={{ fontSize:"clamp(28px,3.5vw,48px)", fontWeight:800, fontFamily:"Syne", lineHeight:1.1, marginBottom:"16px",
              animation: v3 ? "slideInLeft 0.7s ease both" : "none", opacity: v3 ? 1 : 0 }}>
              Simple Process,<br/>
              <span className="glow-text">Explosive Results</span>
            </h2>
            <p style={{ color:"#606070", fontSize:"15px", fontFamily:"DM Sans", lineHeight:1.7, marginBottom:"48px" }}>
              Our battle-tested growth framework has been refined across 300+ apps to deliver consistent, predictable scale.
            </p>

            {[
              { n:"01", title:"Deep Audit", desc:"We analyze your app, competitors, and market position to find every growth lever." },
              { n:"02", title:"Strategy Sprint", desc:"Custom 90-day roadmap built for your category, budget, and goals." },
              { n:"03", title:"Execute & Optimize", desc:"We launch, test, and iterate relentlessly. Data drives every decision." },
              { n:"04", title:"Scale to the Moon", desc:"Double down on what works. Watch your metrics compound." },
            ].map((step, i) => (
              <div key={i} style={{
                display:"flex", gap:"20px", marginBottom:"28px",
                animation: v3 ? `slideInLeft 0.6s ease ${i*0.12}s both` : "none",
                opacity: v3 ? 1 : 0,
              }}>
                <div style={{
                  minWidth:"44px", height:"44px", borderRadius:"12px",
                  background:"linear-gradient(135deg,#3B6EF8,#5B4EF8)", color:"white",
                  display:"flex", alignItems:"center", justifyContent:"center",
                  fontFamily:"Syne", fontWeight:800, fontSize:"13px",
                }}>
                  {step.n}
                </div>
                <div>
                  <div style={{ fontWeight:700, fontFamily:"Syne", fontSize:"16px", marginBottom:"4px" }}>{step.title}</div>
                  <div style={{ fontSize:"14px", color:"#606070", fontFamily:"DM Sans", lineHeight:1.6 }}>{step.desc}</div>
                </div>
              </div>
            ))}

            <button className="btn-primary" onClick={() => scrollTo("contact")} style={{
              padding:"16px 32px", borderRadius:"10px", border:"none",
              background:"linear-gradient(135deg,#3B6EF8,#5B4EF8)",
              color:"white", fontSize:"15px", fontWeight:700, fontFamily:"Syne",
              display:"inline-flex", alignItems:"center", gap:"10px", marginTop:"8px",
            }}>
              <span>Start My Growth Plan</span> <span>→</span>
            </button>
          </div>

          {/* Right visual */}
          <div style={{ position:"relative", animation: v3 ? "slideInRight 0.8s ease both" : "none", opacity: v3 ? 1 : 0 }}>
            <div style={{
              background:"rgba(255,255,255,0.02)", borderRadius:"24px", padding:"32px",
              border:"1px solid rgba(255,255,255,0.08)",
            }}>
              <div style={{ fontSize:"13px", color:"#606070", fontFamily:"DM Sans", marginBottom:"20px" }}>App Growth Timeline</div>
              {[
                { month:"Month 1", val:22, label:"ASO + Creative Setup", color:"#3B6EF8" },
                { month:"Month 2", val:48, label:"UA Campaign Launch", color:"#8B5CF6" },
                { month:"Month 3", val:71, label:"Retention Flows Live", color:"#10B981" },
                { month:"Month 6", val:100, label:"Top 10 Chart Position", color:"#FF5F1F" },
              ].map((row, i) => (
                <div key={i} style={{ marginBottom:"20px" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"6px" }}>
                    <span style={{ fontSize:"13px", fontWeight:600, fontFamily:"Syne" }}>{row.month}</span>
                    <span style={{ fontSize:"12px", color:"#606070", fontFamily:"DM Sans" }}>{row.label}</span>
                  </div>
                  <div style={{ height:"8px", borderRadius:"4px", background:"rgba(255,255,255,0.06)", overflow:"hidden" }}>
                    <div style={{
                      height:"100%", borderRadius:"4px",
                      background:`linear-gradient(90deg, ${row.color}, ${row.color}99)`,
                      width: v3 ? `${row.val}%` : "0%",
                      transition: `width 1.2s ease ${i * 0.2}s`,
                    }}/>
                  </div>
                </div>
              ))}
              <div style={{
                marginTop:"24px", padding:"16px", borderRadius:"14px",
                background:"rgba(59,110,248,0.08)", border:"1px solid rgba(59,110,248,0.2)",
                display:"flex", alignItems:"center", gap:"12px",
              }}>
                <span style={{ fontSize:"28px" }}>🏆</span>
                <div>
                  <div style={{ fontWeight:700, fontFamily:"Syne", fontSize:"15px" }}>Top Chart Achievement</div>
                  <div style={{ fontSize:"12px", color:"#606070", fontFamily:"DM Sans", marginTop:"2px" }}>Average time to #1 in category: 5.8 months</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" ref={s4} style={{ padding:"100px 5%" }}>
        <div style={{ maxWidth:"1200px", margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:"64px" }}>
            <div style={{ display:"inline-block", padding:"6px 16px", borderRadius:"100px",
              border:"1px solid rgba(16,185,129,0.3)", background:"rgba(16,185,129,0.08)",
              fontSize:"12px", fontWeight:600, color:"#34D399", fontFamily:"DM Sans", marginBottom:"16px" }}>
              Client Stories
            </div>
            <h2 style={{ fontSize:"clamp(32px,4vw,52px)", fontWeight:800, fontFamily:"Syne" }}>
              What Our <span className="glow-text">Clients Say</span>
            </h2>
          </div>

          {/* Stats row */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"16px", marginBottom:"48px" }}>
            {[["15K+","Apps in Portfolio"],["50+","Countries Served"],["4.9","Avg Client Rating"],["99%","Retention Rate"]].map(([val,label],i) => (
              <div key={i} style={{
                textAlign:"center", padding:"24px 16px",
                background:"rgba(255,255,255,0.02)", borderRadius:"16px",
                border:"1px solid rgba(255,255,255,0.06)",
                animation: v4 ? `fadeUp 0.6s ease ${i*0.1}s both` : "none", opacity: v4 ? 1 : 0,
              }}>
                <div style={{ fontSize:"28px", fontWeight:800, fontFamily:"Syne", color:"#3B6EF8" }}>{val}</div>
                <div style={{ fontSize:"12px", color:"#606070", fontFamily:"DM Sans", marginTop:"4px" }}>{label}</div>
              </div>
            ))}
          </div>

          {/* Featured testimonial */}
          <div style={{
            background:"rgba(255,255,255,0.025)", borderRadius:"24px", padding:"48px",
            border:"1px solid rgba(255,255,255,0.08)",
            marginBottom:"24px",
            animation: v4 ? "fadeUp 0.6s ease 0.4s both" : "none", opacity: v4 ? 1 : 0,
          }}>
            <div style={{ display:"flex", gap:"4px", marginBottom:"20px" }}>
              {[...Array(5)].map((_,i) => <span key={i} style={{ color:"#F59E0B", fontSize:"20px" }}>★</span>)}
            </div>
            <p style={{ fontSize:"clamp(16px,2vw,22px)", lineHeight:1.6, fontFamily:"DM Sans", color:"#D0D0E0", fontStyle:"italic", marginBottom:"28px" }}>
              "{testimonials[activeTestimonial].text}"
            </p>
            <div style={{ display:"flex", alignItems:"center", gap:"16px" }}>
              <div style={{
                width:"52px", height:"52px", borderRadius:"50%",
                background:"linear-gradient(135deg,#3B6EF8,#FF5F1F)",
                display:"flex", alignItems:"center", justifyContent:"center",
                fontWeight:800, fontFamily:"Syne", fontSize:"16px",
              }}>
                {testimonials[activeTestimonial].avatar}
              </div>
              <div>
                <div style={{ fontWeight:700, fontFamily:"Syne" }}>{testimonials[activeTestimonial].name}</div>
                <div style={{ fontSize:"13px", color:"#3B6EF8", fontFamily:"DM Sans", marginTop:"2px" }}>{testimonials[activeTestimonial].role}</div>
              </div>
              <div style={{ marginLeft:"auto", fontSize:"12px", color:"#404050", fontFamily:"DM Sans", display:"flex", alignItems:"center", gap:"6px" }}>
                <span style={{ width:"8px", height:"8px", borderRadius:"50%", background:"#10B981", display:"inline-block" }}/>
                Verified Client
              </div>
            </div>
          </div>

          {/* Dots */}
          <div style={{ display:"flex", gap:"8px", justifyContent:"center" }}>
            {testimonials.map((_,i) => (
              <button key={i} onClick={() => setActiveTestimonial(i)} style={{
                width: i === activeTestimonial ? "28px" : "8px", height:"8px", borderRadius:"4px",
                background: i === activeTestimonial ? "#3B6EF8" : "rgba(255,255,255,0.2)",
                border:"none", cursor:"pointer", transition:"all 0.3s",
              }}/>
            ))}
          </div>

          {/* 3-col grid */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"20px", marginTop:"32px" }}>
            {testimonials.map((t,i) => (
              <div key={i} style={{
                background:"rgba(255,255,255,0.02)", borderRadius:"20px", padding:"28px",
                border:"1px solid rgba(255,255,255,0.06)",
                animation: v4 ? `fadeUp 0.6s ease ${0.6+i*0.1}s both` : "none", opacity: v4 ? 1 : 0,
              }}>
                <div style={{ display:"flex", gap:"2px", marginBottom:"14px" }}>
                  {[...Array(5)].map((_,j) => <span key={j} style={{ color:"#F59E0B", fontSize:"14px" }}>★</span>)}
                </div>
                <p style={{ fontSize:"14px", color:"#909099", lineHeight:1.65, fontFamily:"DM Sans", marginBottom:"20px", fontStyle:"italic" }}>"{t.text}"</p>
                <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
                  <div style={{
                    width:"36px", height:"36px", borderRadius:"50%",
                    background:"linear-gradient(135deg,#3B6EF8,#FF5F1F)",
                    display:"flex", alignItems:"center", justifyContent:"center",
                    fontWeight:800, fontFamily:"Syne", fontSize:"12px",
                  }}>{t.avatar}</div>
                  <div>
                    <div style={{ fontWeight:700, fontFamily:"Syne", fontSize:"13px" }}>{t.name}</div>
                    <div style={{ fontSize:"11px", color:"#3B6EF8", fontFamily:"DM Sans" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / CONTACT */}
      <section id="contact" ref={s5} style={{ padding:"100px 5%" }}>
        <div style={{ maxWidth:"800px", margin:"0 auto", textAlign:"center" }}>
          <div style={{
            background:"linear-gradient(135deg,rgba(59,110,248,0.1),rgba(139,92,246,0.08),rgba(255,95,31,0.08))",
            borderRadius:"32px", padding:"72px 48px",
            border:"1px solid rgba(59,110,248,0.2)",
            position:"relative", overflow:"hidden",
            animation: v5 ? "fadeUp 0.7s ease both" : "none", opacity: v5 ? 1 : 0,
          }}>
            <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse at 50% 0%,rgba(59,110,248,0.15),transparent 60%)", pointerEvents:"none" }}/>
            <div style={{ position:"relative" }}>
              <div style={{ fontSize:"48px", marginBottom:"16px" }}>🚀</div>
              <h2 style={{ fontSize:"clamp(28px,4vw,48px)", fontWeight:800, fontFamily:"Syne", marginBottom:"16px" }}>
                Ready to <span className="glow-text">Dominate</span> Your Market?
              </h2>
              <p style={{ fontSize:"16px", color:"#707080", fontFamily:"DM Sans", lineHeight:1.7, marginBottom:"40px", maxWidth:"480px", margin:"0 auto 40px" }}>
                Book a free 30-minute growth audit. We'll show you exactly where your app is leaving money on the table.
              </p>
              <div style={{ display:"flex", gap:"16px", justifyContent:"center", flexWrap:"wrap" }}>
                <button className="btn-primary" style={{
                  padding:"18px 40px", borderRadius:"12px", border:"none",
                  background:"linear-gradient(135deg,#3B6EF8,#5B4EF8)",
                  color:"white", fontSize:"16px", fontWeight:700, fontFamily:"Syne",
                  display:"inline-flex", alignItems:"center", gap:"10px",
                }}>
                  <span>Book Free Audit</span> <span>→</span>
                </button>
                <button className="btn-outline" style={{
                  padding:"18px 40px", borderRadius:"12px", border:"1px solid rgba(255,255,255,0.15)",
                  background:"transparent", color:"#F0F0F5", fontSize:"16px", fontWeight:600, fontFamily:"Syne",
                }}>
                  View Case Studies
                </button>
              </div>
              <div style={{ marginTop:"32px", display:"flex", gap:"24px", justifyContent:"center", flexWrap:"wrap" }}>
                {["✓ No commitment","✓ 30-min call","✓ Custom growth plan"].map(t => (
                  <span key={t} style={{ fontSize:"13px", color:"#606070", fontFamily:"DM Sans" }}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop:"1px solid rgba(255,255,255,0.06)", padding:"60px 5% 40px" }}>
        <div style={{ maxWidth:"1200px", margin:"0 auto" }}>
          <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:"48px", marginBottom:"48px" }}>
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:"12px", marginBottom:"16px" }}>
                <Logo />
                <span style={{ fontSize:"20px", fontWeight:800, fontFamily:"Syne" }}>Ever<span style={{ color:"#3B6EF8" }}>mob</span></span>
              </div>
              <p style={{ fontSize:"14px", color:"#505060", fontFamily:"DM Sans", lineHeight:1.7, maxWidth:"280px" }}>
                The modern growth engine for mobile apps. We scale apps from launch to market leadership through data, creativity, and relentless optimization.
              </p>
              <div style={{ display:"flex", gap:"12px", marginTop:"24px" }}>
                {["𝕏","in","f","📸"].map((icon,i) => (
                  <div key={i} style={{
                    width:"36px", height:"36px", borderRadius:"8px",
                    background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.08)",
                    display:"flex", alignItems:"center", justifyContent:"center",
                    fontSize:"14px", cursor:"pointer", transition:"all 0.3s",
                  }}>{icon}</div>
                ))}
              </div>
            </div>

            {[
              { title:"Company", links:["About","Services","Case Studies","Blog","Careers"] },
              { title:"Services", links:["ASO","Paid UA","Retention","Creative Studio","Analytics"] },
              { title:"Resources", links:["Help Center","Growth Blog","App Audit","Partners","Contact"] },
            ].map((col) => (
              <div key={col.title}>
                <div style={{ fontWeight:700, fontFamily:"Syne", marginBottom:"16px", fontSize:"15px" }}>{col.title}</div>
                {col.links.map(link => (
                  <div key={link} style={{ fontSize:"14px", color:"#505060", fontFamily:"DM Sans", marginBottom:"10px", cursor:"pointer", transition:"color 0.2s" }}
                    onMouseEnter={e => e.target.style.color="#3B6EF8"}
                    onMouseLeave={e => e.target.style.color="#505060"}>
                    {link}
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div style={{ borderTop:"1px solid rgba(255,255,255,0.05)", paddingTop:"24px", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:"16px" }}>
            <div style={{ fontSize:"13px", color:"#404050", fontFamily:"DM Sans" }}>© 2026 Evermob. All rights reserved.</div>
            <div style={{ fontSize:"13px", color:"#404050", fontFamily:"DM Sans" }}>
              Suite 7A, Connaught Business Centre, New Delhi, 110001 · support@evermob.io · +91 98765 43210
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}