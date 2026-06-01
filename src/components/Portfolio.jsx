import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Skills", "Projects", "Experience", "Contact"];

const SKILLS = [
  { name: "React.js", icon: "⚛", level: 92, color: "#61DAFB", cat: "Frontend" },
  { name: "Node.js", icon: "⬡", level: 88, color: "#68A063", cat: "Backend" },
  { name: "MongoDB", icon: "🍃", level: 85, color: "#47A248", cat: "Database" },
  { name: "Express.js", icon: "◈", level: 87, color: "#F5A623", cat: "Backend" },
  { name: "JavaScript", icon: "JS", level: 93, color: "#F7DF1E", cat: "Core" },
  { name: "TypeScript", icon: "TS", level: 78, color: "#3178C6", cat: "Core" },
  { name: "HTML5", icon: "⬡", level: 96, color: "#E34F26", cat: "Frontend" },
  { name: "CSS3", icon: "◈", level: 91, color: "#1572B6", cat: "Frontend" },
  { name: "Git", icon: "⌥", level: 89, color: "#F05032", cat: "Tools" },
  { name: "REST APIs", icon: "⚡", level: 90, color: "#00D4AA", cat: "Backend" },
  { name: "Tailwind", icon: "◈", level: 86, color: "#06B6D4", cat: "Frontend" },
  { name: "Redux", icon: "⬡", level: 80, color: "#764ABC", cat: "Frontend" },
];

const PROJECTS = [
  {
    title: "NebulaShop",
    tagline: "Full-stack E-Commerce Platform",
    desc: "MERN-powered marketplace with real-time inventory, Stripe payments, JWT auth, and an AI recommendation engine. Handles 10k+ concurrent users.",
    tags: ["React", "Node.js", "MongoDB", "Stripe", "Redis"],
    accent: "#FF6B35",
    stat: "10k+ users",
    year: "2024",
  },
  {
    title: "Orion Board",
    tagline: "Real-time Project Management",
    desc: "Kanban-style workspace with WebSocket collaboration, drag-and-drop, role-based access control, and analytics dashboards.",
    tags: ["React", "Socket.io", "Express", "PostgreSQL"],
    accent: "#00D4AA",
    stat: "Real-time sync",
    year: "2024",
  },
  {
    title: "PulseChat",
    tagline: "Scalable Chat Application",
    desc: "WhatsApp-inspired messaging app with end-to-end encryption, media sharing, group rooms, and push notifications via Firebase.",
    tags: ["React", "Node.js", "Socket.io", "Firebase"],
    accent: "#7C3AED",
    stat: "E2E Encrypted",
    year: "2023",
  },
  {
    title: "DataForge",
    tagline: "API Aggregation Dashboard",
    desc: "Unified dashboard that aggregates data from 15+ APIs with custom widgets, scheduled reports, and PDF exports.",
    tags: ["React", "Node.js", "Chart.js", "MongoDB"],
    accent: "#F59E0B",
    stat: "15+ APIs",
    year: "2023",
  },
];

const EXPERIENCE = [
  {
    role: "Full Stack Developer Intern",
    company: "TechNova Solutions",
    period: "Jun 2024 – Aug 2024",
    desc: "Built 3 production features for their SaaS platform using React and Node.js. Reduced API response time by 40% through query optimization and Redis caching.",
    skills: ["React", "Node.js", "Redis", "AWS"],
    accent: "#FF6B35",
  },
  {
    role: "Frontend Developer Intern",
    company: "PixelCraft Studio",
    period: "Jan 2024 – Apr 2024",
    desc: "Developed responsive UI components used by 5k+ daily active users. Led migration from class components to hooks, cutting bundle size by 28%.",
    skills: ["React", "TypeScript", "Tailwind", "Figma"],
    accent: "#00D4AA",
  },
  {
    role: "Open Source Contributor",
    company: "GitHub Community",
    period: "2023 – Present",
    desc: "Active contributor to 8+ open-source repositories. Authored a widely-used React hooks library with 400+ GitHub stars.",
    skills: ["React", "JavaScript", "Git", "Documentation"],
    accent: "#7C3AED",
  },
];

const TECH_BADGES = ["React", "Node.js", "MongoDB", "Express", "JavaScript", "TypeScript", "Git", "REST APIs"];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function AnimatedText({ text, inView, delay = 0 }) {
  return (
    <span style={{ display: "inline-block", overflow: "hidden" }}>
      <span style={{
        display: "inline-block",
        transform: inView ? "translateY(0)" : "translateY(110%)",
        transition: `transform 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
        willChange: "transform"
      }}>
        {text}
      </span>
    </span>
  );
}

function SkillCard({ skill, inView, idx }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered
          ? `linear-gradient(135deg, rgba(${hexToRgb(skill.color)},0.12) 0%, rgba(10,14,25,0.9) 100%)`
          : "rgba(255,255,255,0.03)",
        border: `1px solid ${hovered ? skill.color + "60" : "rgba(255,255,255,0.07)"}`,
        borderRadius: 16,
        padding: "20px",
        cursor: "default",
        transition: "all 0.35s cubic-bezier(0.16,1,0.3,1)",
        transform: inView ? (hovered ? "translateY(-4px) scale(1.02)" : "translateY(0)") : "translateY(30px)",
        opacity: inView ? 1 : 0,
        transitionDelay: `${idx * 0.05}s`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", top: 0, right: 0, width: 60, height: 60, borderRadius: "0 16px 0 60px", background: `${skill.color}10`, transition: "all 0.35s" }} />
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
        <div style={{
          width: 38, height: 38, borderRadius: 10,
          background: `${skill.color}20`,
          border: `1px solid ${skill.color}40`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 14, fontWeight: 700, color: skill.color, fontFamily: "monospace",
          transition: "all 0.35s",
          transform: hovered ? "rotate(8deg) scale(1.1)" : "none"
        }}>{skill.icon}</div>
        <div>
          <div style={{ fontWeight: 600, fontSize: 14, color: "#E8EAF0", fontFamily: "'Outfit', sans-serif" }}>{skill.name}</div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", fontFamily: "'Outfit', sans-serif", textTransform: "uppercase", letterSpacing: 1 }}>{skill.cat}</div>
        </div>
      </div>
      <div style={{ height: 3, background: "rgba(255,255,255,0.06)", borderRadius: 99, overflow: "hidden" }}>
        <div style={{
          height: "100%", borderRadius: 99,
          background: `linear-gradient(90deg, ${skill.color}99, ${skill.color})`,
          width: inView ? `${skill.level}%` : "0%",
          transition: `width 1.2s cubic-bezier(0.16,1,0.3,1) ${idx * 0.05 + 0.3}s`,
          boxShadow: `0 0 8px ${skill.color}60`
        }} />
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 6 }}>
        <span style={{ fontSize: 11, color: skill.color, fontFamily: "monospace" }}>{skill.level}%</span>
      </div>
    </div>
  );
}

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r},${g},${b}`;
}

function ProjectCard({ project, idx }) {
  const [hovered, setHovered] = useState(false);
  const [ref, inView] = useInView(0.1);
  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "rgba(255,255,255,0.025)",
        border: `1px solid ${hovered ? project.accent + "50" : "rgba(255,255,255,0.06)"}`,
        borderRadius: 20,
        padding: 0,
        overflow: "hidden",
        transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)",
        transform: inView ? (hovered ? "translateY(-6px)" : "translateY(0)") : "translateY(40px)",
        opacity: inView ? 1 : 0,
        transitionDelay: `${idx * 0.1}s`,
        cursor: "default",
        position: "relative",
      }}
    >
      {/* Top preview area */}
      <div style={{
        height: 160,
        background: `linear-gradient(135deg, ${project.accent}18 0%, rgba(5,8,18,0.95) 100%)`,
        position: "relative",
        display: "flex", alignItems: "center", justifyContent: "center",
        overflow: "hidden",
        borderBottom: `1px solid rgba(255,255,255,0.05)`,
      }}>
        <div style={{ position: "absolute", top: 16, right: 16, background: `${project.accent}22`, border: `1px solid ${project.accent}40`, borderRadius: 20, padding: "4px 12px", fontSize: 11, color: project.accent, fontFamily: "monospace" }}>{project.year}</div>
        <div style={{ position: "absolute", bottom: 16, left: 20, fontSize: 12, color: "rgba(255,255,255,0.3)", fontFamily: "'Outfit', sans-serif" }}>{project.stat}</div>
        <div style={{
          width: 70, height: 70, borderRadius: "50%",
          background: `${project.accent}15`,
          border: `2px solid ${project.accent}30`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 26,
          transform: hovered ? "scale(1.12) rotate(8deg)" : "scale(1)",
          transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1)",
          boxShadow: hovered ? `0 0 30px ${project.accent}40` : "none",
        }}>
          {idx === 0 ? "🛒" : idx === 1 ? "📋" : idx === 2 ? "💬" : "📊"}
        </div>
        {/* Decorative grid lines */}
        <svg style={{ position: "absolute", inset: 0, opacity: 0.08 }} width="100%" height="100%">
          <defs>
            <pattern id={`grid-${idx}`} width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" fill="none" stroke={project.accent} strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#grid-${idx})`}/>
        </svg>
      </div>
      {/* Card body */}
      <div style={{ padding: "20px 22px 22px" }}>
        <div style={{ marginBottom: 4 }}>
          <span style={{ fontSize: 11, color: project.accent, fontFamily: "'Outfit', sans-serif", textTransform: "uppercase", letterSpacing: 1.5, fontWeight: 600 }}>{project.tagline}</span>
        </div>
        <h3 style={{ margin: "0 0 10px", fontSize: 20, fontWeight: 700, color: "#E8EAF0", fontFamily: "'Outfit', sans-serif", letterSpacing: -0.3 }}>{project.title}</h3>
        <p style={{ margin: "0 0 16px", fontSize: 13.5, lineHeight: 1.65, color: "rgba(255,255,255,0.45)", fontFamily: "'Outfit', sans-serif" }}>{project.desc}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 18 }}>
          {project.tags.map(t => (
            <span key={t} style={{
              fontSize: 11, padding: "4px 10px", borderRadius: 99,
              background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)",
              color: "rgba(255,255,255,0.5)", fontFamily: "'Outfit', sans-serif", fontWeight: 500
            }}>{t}</span>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button style={{
            flex: 1, padding: "9px 0", borderRadius: 10,
            background: `${project.accent}18`, border: `1px solid ${project.accent}40`,
            color: project.accent, fontSize: 12, fontFamily: "'Outfit', sans-serif", fontWeight: 600,
            cursor: "pointer", transition: "all 0.2s",
            letterSpacing: 0.3
          }}>⟢ Live Demo</button>
          <button style={{
            flex: 1, padding: "9px 0", borderRadius: 10,
            background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)",
            color: "rgba(255,255,255,0.55)", fontSize: 12, fontFamily: "'Outfit', sans-serif", fontWeight: 600,
            cursor: "pointer", transition: "all 0.2s", letterSpacing: 0.3
          }}>◈ GitHub</button>
        </div>
      </div>
    </div>
  );
}

function FloatingBadge({ tech, style }) {
  return (
    <div style={{
      position: "absolute",
      background: "rgba(255,255,255,0.04)",
      backdropFilter: "blur(12px)",
      border: "1px solid rgba(255,255,255,0.1)",
      borderRadius: 12,
      padding: "7px 14px",
      fontSize: 12,
      fontWeight: 600,
      color: "rgba(255,255,255,0.7)",
      fontFamily: "'Outfit', sans-serif",
      whiteSpace: "nowrap",
      ...style,
    }}>
      {tech}
    </div>
  );
}

export default function Portfolio() {
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [formSent, setFormSent] = useState(false);
  const [heroInView, heroRef] = [useRef(null), true]; // Always show hero
  const [skillsRef, skillsInView] = useInView(0.1);
  const [aboutRef, aboutInView] = useInView(0.15);
  const [expRef, expInView] = useInView(0.1);
  const [contactRef, contactInView] = useInView(0.15);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSent(true);
  };

  const navBg = scrollY > 60
    ? "rgba(5,8,18,0.85)"
    : "transparent";

  return (
    <div style={{
      background: "#050812",
      color: "#E8EAF0",
      fontFamily: "'Outfit', sans-serif",
      minHeight: "100vh",
      overflowX: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Space+Mono:wght@400;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #050812; }
        ::-webkit-scrollbar-thumb { background: rgba(255,107,53,0.4); border-radius: 99px; }
        @keyframes float { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-12px); } }
        @keyframes float2 { 0%,100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-8px) rotate(3deg); } }
        @keyframes pulse-ring { 0% { transform: scale(0.9); opacity: 0.8; } 100% { transform: scale(1.5); opacity: 0; } }
        @keyframes blink { 0%,100% { opacity: 1; } 50% { opacity: 0; } }
        @keyframes spin-slow { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        @keyframes gradient-shift { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .nav-link { color: rgba(255,255,255,0.5); font-size: 13.5px; font-weight: 500; cursor: pointer; text-decoration: none; transition: color 0.2s; letter-spacing: 0.3px; background: none; border: none; font-family: 'Outfit', sans-serif; }
        .nav-link:hover { color: #FF6B35; }
        .cta-primary { background: linear-gradient(135deg, #FF6B35, #F59E0B); color: #050812; font-weight: 700; border: none; border-radius: 12px; padding: 14px 28px; font-size: 14px; font-family: 'Outfit', sans-serif; cursor: pointer; transition: all 0.3s; letter-spacing: 0.3px; }
        .cta-primary:hover { transform: translateY(-2px); box-shadow: 0 12px 40px rgba(255,107,53,0.35); }
        .cta-secondary { background: transparent; color: rgba(255,255,255,0.7); font-weight: 600; border: 1px solid rgba(255,255,255,0.15); border-radius: 12px; padding: 14px 28px; font-size: 14px; font-family: 'Outfit', sans-serif; cursor: pointer; transition: all 0.3s; letter-spacing: 0.3px; }
        .cta-secondary:hover { background: rgba(255,255,255,0.05); border-color: rgba(255,255,255,0.3); transform: translateY(-2px); }
        .exp-card:hover { transform: translateX(6px); }
        input, textarea { background: rgba(255,255,255,0.04) !important; border: 1px solid rgba(255,255,255,0.1) !important; color: #E8EAF0 !important; border-radius: 12px !important; padding: 14px 16px !important; font-family: 'Outfit', sans-serif !important; font-size: 14px !important; width: 100% !important; outline: none !important; transition: border 0.2s !important; }
        input:focus, textarea:focus { border-color: rgba(255,107,53,0.5) !important; }
        input::placeholder, textarea::placeholder { color: rgba(255,255,255,0.25) !important; }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 5%",
        height: 64,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: navBg,
        backdropFilter: scrollY > 60 ? "blur(20px)" : "none",
        borderBottom: scrollY > 60 ? "1px solid rgba(255,255,255,0.06)" : "none",
        transition: "all 0.4s ease"
      }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 16, fontWeight: 700, letterSpacing: -0.5 }}>
          <span style={{ color: "#FF6B35" }}>{"<"}</span>
          <span style={{ color: "#E8EAF0" }}>Alex Dev</span>
          <span style={{ color: "#FF6B35" }}>{"/ >"}</span>
        </div>
        <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
          {NAV_LINKS.map(l => (
            <button key={l} className="nav-link" onClick={() => scrollTo(l.toLowerCase())}>{l}</button>
          ))}
          <button className="cta-primary" style={{ padding: "9px 20px", fontSize: 13 }} onClick={() => scrollTo("contact")}>
            Hire Me ↗
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section id="hero" style={{
        minHeight: "100vh",
        display: "flex", alignItems: "center",
        padding: "120px 8% 80px",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* BG Effects */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <div style={{ position: "absolute", top: "15%", left: "55%", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,107,53,0.08) 0%, transparent 70%)", transform: `translateY(${scrollY * 0.15}px)` }} />
          <div style={{ position: "absolute", top: "30%", left: "60%", width: 350, height: 350, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,212,170,0.07) 0%, transparent 70%)", transform: `translateY(${scrollY * 0.08}px)` }} />
          <div style={{ position: "absolute", bottom: "10%", left: "20%", width: 400, height: 2, background: "linear-gradient(90deg, transparent, rgba(255,107,53,0.3), transparent)" }} />
          {/* Grid */}
          <svg style={{ position: "absolute", inset: 0, opacity: 0.025, width: "100%", height: "100%" }}>
            <defs>
              <pattern id="hero-grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(255,255,255,1)" strokeWidth="0.8"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hero-grid)"/>
          </svg>
        </div>

        <div style={{ maxWidth: 1200, width: "100%", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center", position: "relative" }}>
          {/* Left */}
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,107,53,0.1)", border: "1px solid rgba(255,107,53,0.25)", borderRadius: 99, padding: "6px 16px", marginBottom: 28, animation: "fadeUp 0.8s ease forwards" }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#FF6B35", display: "inline-block", animation: "blink 2s ease infinite" }} />
              <span style={{ fontSize: 12, color: "#FF6B35", fontWeight: 600, letterSpacing: 0.5 }}>Available for Opportunities</span>
            </div>
            <h1 style={{ fontSize: "clamp(38px, 5vw, 64px)", fontWeight: 900, lineHeight: 1.08, letterSpacing: -2, marginBottom: 20, animation: "fadeUp 0.8s 0.1s ease both" }}>
              <span style={{ display: "block", color: "#E8EAF0" }}>Building Digital</span>
              <span style={{ display: "block", background: "linear-gradient(135deg, #FF6B35 0%, #F59E0B 50%, #00D4AA 100%)", backgroundSize: "200% 200%", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", animation: "gradient-shift 4s ease infinite" }}>
                Experiences
              </span>
              <span style={{ display: "block", color: "#E8EAF0" }}>That Matter</span>
            </h1>
            <p style={{ fontSize: 16, lineHeight: 1.75, color: "rgba(255,255,255,0.45)", maxWidth: 480, marginBottom: 36, animation: "fadeUp 0.8s 0.2s ease both" }}>
              MERN Stack Developer crafting scalable, high-performance web applications. I turn complex problems into elegant, user-centric solutions.
            </p>
            <div style={{ display: "flex", gap: 14, marginBottom: 48, animation: "fadeUp 0.8s 0.3s ease both" }}>
              <button className="cta-primary" onClick={() => scrollTo("projects")}>View My Work ↗</button>
              <button className="cta-secondary" onClick={() => scrollTo("contact")}>Let's Connect</button>
            </div>
            <div style={{ display: "flex", gap: 28, animation: "fadeUp 0.8s 0.4s ease both" }}>
              {[["12+", "Projects Built"], ["3+", "Internships"], ["400+", "GitHub Stars"]].map(([n, l]) => (
                <div key={l}>
                  <div style={{ fontSize: 24, fontWeight: 800, color: "#FF6B35", fontFamily: "'Space Mono', monospace" }}>{n}</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", fontWeight: 500, letterSpacing: 0.3 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Avatar + floating badges */}
          <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", height: 480 }}>
            {/* Outer ring */}
            <div style={{ position: "absolute", width: 360, height: 360, borderRadius: "50%", border: "1px solid rgba(255,107,53,0.12)", animation: "spin-slow 20s linear infinite" }}>
              {[0, 90, 180, 270].map((deg, i) => (
                <div key={i} style={{ position: "absolute", width: 8, height: 8, borderRadius: "50%", background: "rgba(255,107,53,0.5)", top: "50%", left: "50%", transform: `rotate(${deg}deg) translateX(180px) translateY(-50%)` }} />
              ))}
            </div>
            {/* Middle ring */}
            <div style={{ position: "absolute", width: 290, height: 290, borderRadius: "50%", border: "1px solid rgba(0,212,170,0.1)" }} />
            {/* Avatar */}
            <div style={{
              width: 220, height: 220, borderRadius: "50%",
              background: "linear-gradient(135deg, rgba(255,107,53,0.2), rgba(0,212,170,0.1))",
              border: "2px solid rgba(255,107,53,0.3)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 72,
              boxShadow: "0 0 80px rgba(255,107,53,0.15), 0 0 30px rgba(0,212,170,0.1)",
              animation: "float 6s ease-in-out infinite",
              position: "relative",
              zIndex: 2,
            }}>
              👨‍💻
            </div>
            {/* Floating badges */}
            <FloatingBadge tech="⚛ React.js" style={{ top: "5%", left: "5%", animation: "float 7s ease-in-out infinite" }} />
            <FloatingBadge tech="⬡ Node.js" style={{ top: "12%", right: "0%", animation: "float2 8s ease-in-out infinite" }} />
            <FloatingBadge tech="🍃 MongoDB" style={{ bottom: "20%", left: "0%", animation: "float 9s ease-in-out infinite 1s" }} />
            <FloatingBadge tech="◈ Express" style={{ bottom: "10%", right: "5%", animation: "float2 6.5s ease-in-out infinite 0.5s" }} />
            <FloatingBadge tech="JS" style={{ top: "50%", right: "-2%", animation: "float 10s ease-in-out infinite 2s" }} />
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <div style={{ fontSize: 10, color: "rgba(255,255,255,0.25)", letterSpacing: 3, textTransform: "uppercase" }}>Scroll</div>
          <div style={{ width: 1, height: 40, background: "linear-gradient(180deg, rgba(255,107,53,0.6), transparent)", animation: "blink 2s ease infinite" }} />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: "100px 8%", position: "relative" }}>
        <div ref={aboutRef} style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16 }}>
            <div style={{ width: 32, height: 1, background: "#FF6B35" }} />
            <span style={{ fontSize: 12, color: "#FF6B35", fontWeight: 600, letterSpacing: 2, textTransform: "uppercase" }}>About Me</span>
          </div>
          <h2 style={{ fontSize: "clamp(28px,4vw,48px)", fontWeight: 800, letterSpacing: -1.5, marginBottom: 60, transform: aboutInView ? "translateY(0)" : "translateY(30px)", opacity: aboutInView ? 1 : 0, transition: "all 0.8s cubic-bezier(0.16,1,0.3,1)" }}>
            Passionate Developer,<br /><span style={{ color: "rgba(255,255,255,0.3)" }}>Problem Solver.</span>
          </h2>

          {/* Bento grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridTemplateRows: "auto auto", gap: 16 }}>
            {/* Big card */}
            <div style={{
              gridColumn: "span 2",
              background: "rgba(255,255,255,0.025)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 20, padding: "32px",
              transform: aboutInView ? "translateY(0)" : "translateY(30px)",
              opacity: aboutInView ? 1 : 0,
              transition: "all 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s"
            }}>
              <div style={{ fontSize: 32, marginBottom: 16 }}>🚀</div>
              <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12, color: "#E8EAF0" }}>Hi, I'm Sarmistha Panigrahi</h3>
              <p style={{ fontSize: 14.5, lineHeight: 1.8, color: "rgba(255,255,255,0.45)" }}>
                A final-year Computer Science student and MERN Stack Developer with a passion for building beautiful, performant web applications. I specialize in creating full-stack solutions — from pixel-perfect UIs to scalable server architectures.
              </p>
              <p style={{ fontSize: 14.5, lineHeight: 1.8, color: "rgba(255,255,255,0.45)", marginTop: 12 }}>
                When I'm not coding, I'm contributing to open-source, exploring new tech, or mentoring fellow developers in my college's coding club.
              </p>
            </div>

            {/* Education card */}
            <div style={{
              background: "linear-gradient(135deg, rgba(255,107,53,0.1), rgba(5,8,18,0.8))",
              border: "1px solid rgba(255,107,53,0.2)",
              borderRadius: 20, padding: "28px",
              transform: aboutInView ? "translateY(0)" : "translateY(30px)",
              opacity: aboutInView ? 1 : 0,
              transition: "all 0.8s cubic-bezier(0.16,1,0.3,1) 0.15s"
            }}>
              <div style={{ fontSize: 28, marginBottom: 12 }}>🎓</div>
              <div style={{ fontSize: 11, color: "#FF6B35", fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 8 }}>Education</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#E8EAF0", marginBottom: 4 }}>Master Computer Application</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.4)" }}>GITA Autonomous College • 2025–2027</div>
              <div style={{ marginTop: 16, padding: "8px 14px", background: "rgba(255,107,53,0.1)", borderRadius: 8, display: "inline-block" }}>
                <span style={{ fontSize: 13, color: "#FF6B35", fontWeight: 600 }}>SGPA: 9.88 / 10</span>
              </div>
            </div>

            {/* Location card */}
            <div style={{
              background: "rgba(0,212,170,0.05)",
              border: "1px solid rgba(0,212,170,0.15)",
              borderRadius: 20, padding: "28px",
              transform: aboutInView ? "translateY(0)" : "translateY(30px)",
              opacity: aboutInView ? 1 : 0,
              transition: "all 0.8s cubic-bezier(0.16,1,0.3,1) 0.2s"
            }}>
              <div style={{ fontSize: 28, marginBottom: 12 }}>📍</div>
              <div style={{ fontSize: 11, color: "#00D4AA", fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 8 }}>Location</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#E8EAF0" }}>Bhubaneswar, India</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginTop: 4 }}>Open to Remote & Relocation</div>
            </div>

            {/* Fun fact card */}
            <div style={{
              background: "rgba(124,58,237,0.07)",
              border: "1px solid rgba(124,58,237,0.2)",
              borderRadius: 20, padding: "28px",
              transform: aboutInView ? "translateY(0)" : "translateY(30px)",
              opacity: aboutInView ? 1 : 0,
              transition: "all 0.8s cubic-bezier(0.16,1,0.3,1) 0.25s"
            }}>
              <div style={{ fontSize: 28, marginBottom: 12 }}>⚡</div>
              <div style={{ fontSize: 11, color: "#7C3AED", fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 8 }}>Currently Learning</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {["Next.js", "Docker", "GraphQL", "AWS"].map(t => (
                  <span key={t} style={{ fontSize: 12, padding: "4px 10px", borderRadius: 99, background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.2)", color: "rgba(200,180,255,0.8)" }}>{t}</span>
                ))}
              </div>
            </div>

            {/* Languages card */}
            <div style={{
              background: "rgba(245,158,11,0.05)",
              border: "1px solid rgba(245,158,11,0.15)",
              borderRadius: 20, padding: "28px",
              transform: aboutInView ? "translateY(0)" : "translateY(30px)",
              opacity: aboutInView ? 1 : 0,
              transition: "all 0.8s cubic-bezier(0.16,1,0.3,1) 0.3s"
            }}>
              <div style={{ fontSize: 28, marginBottom: 12 }}>🌐</div>
              <div style={{ fontSize: 11, color: "#F59E0B", fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 8 }}>Languages</div>
              <div style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: 1.7 }}>English (Fluent)<br />Hindi (Fluent)<br />Odia (Native)</div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ padding: "100px 8%", position: "relative" }}>
        <div style={{ position: "absolute", top: "20%", right: "5%", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,212,170,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div ref={skillsRef} style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16 }}>
            <div style={{ width: 32, height: 1, background: "#00D4AA" }} />
            <span style={{ fontSize: 12, color: "#00D4AA", fontWeight: 600, letterSpacing: 2, textTransform: "uppercase" }}>Skills</span>
          </div>
          <h2 style={{ fontSize: "clamp(28px,4vw,48px)", fontWeight: 800, letterSpacing: -1.5, marginBottom: 14, transform: skillsInView ? "translateY(0)" : "translateY(30px)", opacity: skillsInView ? 1 : 0, transition: "all 0.8s cubic-bezier(0.16,1,0.3,1)" }}>
            My Technical Arsenal
          </h2>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.4)", marginBottom: 48, maxWidth: 500, opacity: skillsInView ? 1 : 0, transition: "all 0.8s 0.1s" }}>Tools and technologies I use to build world-class products.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 14 }}>
            {SKILLS.map((skill, idx) => <SkillCard key={skill.name} skill={skill} inView={skillsInView} idx={idx} />)}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ padding: "100px 8%", position: "relative" }}>
        <div style={{ position: "absolute", top: "10%", left: "5%", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,107,53,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16 }}>
            <div style={{ width: 32, height: 1, background: "#F59E0B" }} />
            <span style={{ fontSize: 12, color: "#F59E0B", fontWeight: 600, letterSpacing: 2, textTransform: "uppercase" }}>Projects</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48 }}>
            <h2 style={{ fontSize: "clamp(28px,4vw,48px)", fontWeight: 800, letterSpacing: -1.5 }}>
              Featured Work
            </h2>
            <a href="#" style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", textDecoration: "none", fontWeight: 500 }}>View All on GitHub →</a>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
            {PROJECTS.map((p, i) => <ProjectCard key={p.title} project={p} idx={i} />)}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" style={{ padding: "100px 8%", position: "relative" }}>
        <div ref={expRef} style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16 }}>
            <div style={{ width: 32, height: 1, background: "#7C3AED" }} />
            <span style={{ fontSize: 12, color: "#7C3AED", fontWeight: 600, letterSpacing: 2, textTransform: "uppercase" }}>Experience</span>
          </div>
          <h2 style={{ fontSize: "clamp(28px,4vw,48px)", fontWeight: 800, letterSpacing: -1.5, marginBottom: 56, transform: expInView ? "translateY(0)" : "translateY(30px)", opacity: expInView ? 1 : 0, transition: "all 0.8s cubic-bezier(0.16,1,0.3,1)" }}>
            My Journey So Far
          </h2>
          <div style={{ position: "relative" }}>
            {/* Timeline line */}
            <div style={{ position: "absolute", left: 19, top: 0, bottom: 0, width: 1, background: "linear-gradient(180deg, rgba(255,107,53,0.5), rgba(124,58,237,0.2), transparent)" }} />
            <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
              {EXPERIENCE.map((exp, idx) => (
                <div key={exp.company} className="exp-card" style={{
                  display: "flex", gap: 28,
                  transform: expInView ? "translateY(0) translateX(0)" : "translateY(20px)",
                  opacity: expInView ? 1 : 0,
                  transition: `all 0.7s cubic-bezier(0.16,1,0.3,1) ${idx * 0.12}s`,
                }}>
                  {/* Dot */}
                  <div style={{ position: "relative", flexShrink: 0 }}>
                    <div style={{ width: 38, height: 38, borderRadius: "50%", background: `${exp.accent}18`, border: `2px solid ${exp.accent}60`, display: "flex", alignItems: "center", justifyContent: "center", marginTop: 4 }}>
                      <div style={{ width: 10, height: 10, borderRadius: "50%", background: exp.accent }} />
                    </div>
                  </div>
                  {/* Card */}
                  <div style={{
                    flex: 1,
                    background: "rgba(255,255,255,0.025)",
                    border: `1px solid rgba(255,255,255,0.07)`,
                    borderRadius: 16,
                    padding: "24px 26px",
                    transition: "all 0.3s",
                    borderLeft: `3px solid ${exp.accent}50`,
                  }}>

                    {/* COMPANY DETAILS */}

                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8, flexWrap: "wrap", gap: 8 }}>
                      <div>
                        <h3 style={{ fontSize: 17, fontWeight: 700, color: "#E8EAF0", marginBottom: 3 }}>{exp.role}</h3>
                        {/* <div style={{ fontSize: 13, color: exp.accent, fontWeight: 600 }}>{exp.company}</div> */}
                      </div>
                      
                      {/* EXPERIENCE PERIOD */}

                      {/* <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 99, padding: "4px 12px", fontFamily: "'Space Mono', monospace", whiteSpace: "nowrap" }}>
                        {exp.period}
                      </span> */}
                    </div>
                    <p style={{ fontSize: 13.5, lineHeight: 1.7, color: "rgba(255,255,255,0.45)", marginBottom: 16 }}>{exp.desc}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                      {exp.skills.map(s => (
                        <span key={s} style={{ fontSize: 11, padding: "3px 10px", borderRadius: 99, background: `${exp.accent}12`, border: `1px solid ${exp.accent}25`, color: exp.accent, fontWeight: 500 }}>{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "100px 8% 120px", position: "relative" }}>
        <div style={{ position: "absolute", top: "20%", left: "50%", transform: "translateX(-50%)", width: 600, height: 400, background: "radial-gradient(ellipse, rgba(255,107,53,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div ref={contactRef} style={{ maxWidth: 900, margin: "0 auto", position: "relative" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div style={{ display: "inline-flex", gap: 12, alignItems: "center", marginBottom: 16 }}>
              <div style={{ width: 32, height: 1, background: "#FF6B35" }} />
              <span style={{ fontSize: 12, color: "#FF6B35", fontWeight: 600, letterSpacing: 2, textTransform: "uppercase" }}>Contact</span>
              <div style={{ width: 32, height: 1, background: "#FF6B35" }} />
            </div>
            <h2 style={{ fontSize: "clamp(28px,4vw,52px)", fontWeight: 800, letterSpacing: -1.5, marginBottom: 16, transform: contactInView ? "translateY(0)" : "translateY(30px)", opacity: contactInView ? 1 : 0, transition: "all 0.8s cubic-bezier(0.16,1,0.3,1)" }}>
              Let's Build Something<br /><span style={{ color: "#FF6B35" }}>Amazing Together</span>
            </h2>
            <p style={{ fontSize: 15, color: "rgba(255,255,255,0.4)", opacity: contactInView ? 1 : 0, transition: "all 0.8s 0.1s" }}>
              Open to internships, full-time roles, and freelance projects.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, opacity: contactInView ? 1 : 0, transition: "all 0.8s 0.2s" }}>
            {/* Form */}
            <div style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 20, padding: "32px" }}>
              {formSent ? (
                <div style={{ textAlign: "center", padding: "40px 0" }}>
                  <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: "#00D4AA", marginBottom: 8 }}>Message Sent!</div>
                  <div style={{ fontSize: 14, color: "rgba(255,255,255,0.4)" }}>I'll get back to you within 24 hours.</div>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 24, color: "#E8EAF0" }}>Send a Message</h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    <input placeholder="Your Name" value={contactForm.name} onChange={e => setContactForm(p => ({...p, name: e.target.value}))} required />
                    <input type="email" placeholder="Email Address" value={contactForm.email} onChange={e => setContactForm(p => ({...p, email: e.target.value}))} required />
                    <textarea rows={4} placeholder="Your message..." value={contactForm.message} onChange={e => setContactForm(p => ({...p, message: e.target.value}))} required style={{ resize: "vertical" }} />
                    <button type="submit" className="cta-primary" style={{ width: "100%", textAlign: "center" }}>
                      Send Message ↗
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Info panel */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { icon: "📧", label: "Email", val: "sarmisthap559@gmail.com", color: "#FF6B35" },
                { icon: "💼", label: "LinkedIn", val: "linkedin.com/in/sarmistha-panigrahi", color: "#0A66C2" },
                { icon: "⌥", label: "GitHub", val: "github.com/Dolly-2005", color: "#E8EAF0" },
                // { icon: "🐦", label: "Twitter", val: "@alexjohnson_dev", color: "#1DA1F2" },
              ].map(item => (
                <div key={item.label} style={{
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 14, padding: "16px 20px",
                  display: "flex", alignItems: "center", gap: 14,
                  cursor: "pointer", transition: "all 0.25s",
                }}>
                  <div style={{ fontSize: 22 }}>{item.icon}</div>
                  <div>
                    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", fontWeight: 500, letterSpacing: 1, textTransform: "uppercase", marginBottom: 2 }}>{item.label}</div>
                    <div style={{ fontSize: 13.5, color: item.color, fontWeight: 500 }}>{item.val}</div>
                  </div>
                </div>
              ))}

              {/* CTA */}
              <div style={{ background: "linear-gradient(135deg, rgba(255,107,53,0.15), rgba(245,158,11,0.08))", border: "1px solid rgba(255,107,53,0.25)", borderRadius: 14, padding: "20px", marginTop: 4 }}>
                <div style={{ fontSize: 13, color: "#FF6B35", fontWeight: 600, marginBottom: 6 }}>⚡ Quick Response Guaranteed</div>
                <div style={{ fontSize: 12.5, color: "rgba(255,255,255,0.4)", lineHeight: 1.6 }}>I respond to all inquiries within 24 hours. Ready to discuss your next big idea.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "28px 8%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 13 }}>
          {/* <span style={{ color: "#FF6B35" }}>{"<"}</span>
          <span style={{ color: "rgba(255,255,255,0.6)" }}>Alex Dev</span>
          <span style={{ color: "#FF6B35" }}>{"/ >"}</span> */}
        </div>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.25)" }}>Crafted with ⚡ & React • {new Date().getFullYear()}</div>
      </footer>
    </div>
  );
}