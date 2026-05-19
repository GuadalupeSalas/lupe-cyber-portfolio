import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import { Shield, Terminal, Mail, Phone, MapPin, ExternalLink, Briefcase, GraduationCap, Code2, Radio, Lock, Server, Zap, Download } from "lucide-react";
import "./styles.css";

function Button({ children, variant = "default", className = "" }) {
  return <button className={`btn ${variant === "outline" ? "btn-outline" : "btn-default"} ${className}`}>{children}</button>;
}

export default function CyberpunkPortfolio() {
  const [bootComplete, setBootComplete] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setBootComplete(true), 2600);
    return () => clearTimeout(timer);
  }, []);

  const sectionMotion = {
    hidden: { opacity: 0, y: 55, filter: "blur(10px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.75, ease: "easeOut" } }
  };

  const skills = [
    "Active Directory", "Azure / Microsoft 365", "Intune", "Jamf", "Windows 10/11", "macOS Support",
    "Networking", "VMware", "Cybersecurity Fundamentals", "Ticketing Systems", "Endpoint Support", "Documentation"
  ];

  const projects = [
    { title: "Network & Security Labs", tag: "NET-OPS", desc: "Hands-on labs using Cisco Packet Tracer, Wireshark, Windows Server, DNS, DHCP, NAT, and secure remote access concepts." },
    { title: "Endpoint Administration", tag: "SYS-CORE", desc: "Supported Windows and macOS devices, managed users, deployed applications, troubleshot hardware/software issues, and maintained assets." },
    { title: "Cybersecurity Growth Path", tag: "SOC-PATH", desc: "Building skills toward SOC and cybersecurity roles through coursework, labs, certifications, and real-world IT support experience." }
  ];

  const experience = [
    { role: "IT Systems Technician", company: "SpiritJersey", time: "April 2025 – May 2026", desc: "Application management and deployment, executive support, onboarding, Intune, Active Directory, Zoom/Teams support, ERP account support, procurement, and SOP documentation." },
    { role: "IT Technician Tier 2", company: "The People Concern", time: "July 2023 – March 2025", desc: "Provided technical support for users, systems, hardware, software, account access, troubleshooting, and daily IT operations." },
    { role: "Advanced Repair Agent", company: "Geek Squad", time: "May 2020 – July 2023", desc: "Diagnosed and repaired client devices, resolved hardware/software issues, supported Windows and macOS systems, and delivered customer-focused technical service." }
  ];

  return (
    <div className="site-shell">
      {!bootComplete && <BootScreen />}
      <div className="bg-orbs" />
      <motion.div className="orb orb-cyan" animate={{ x: [0, 80, 20, 0], y: [0, 30, 70, 0], scale: [1, 1.2, 0.9, 1] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div className="orb orb-fuchsia" animate={{ x: [0, -70, -20, 0], y: [0, 80, 20, 0], scale: [1, 0.85, 1.15, 1] }} transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }} />
      <div className="grid-overlay" />
      <div className="scanlines" />
      <motion.div className="scanner" animate={{ y: [0, 500, 900, 0], opacity: [0.15, 0.7, 0.25, 0.15] }} transition={{ duration: 5, repeat: Infinity, ease: "linear" }} />

      <motion.header initial={{ y: -80, opacity: 0 }} animate={{ y: bootComplete ? 0 : -80, opacity: bootComplete ? 1 : 0 }} transition={{ duration: 0.7, ease: "easeOut" }} className="topbar">
        <nav className="nav">
          <div className="brand">
            <div className="brand-icon"><Shield size={24} /><span /></div>
            <div><b>LUPE//CYBER</b><small>SYSTEM ONLINE</small></div>
          </div>
          <div className="navlinks">
            <a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#contact">Contact</a>
          </div>
        </nav>
      </motion.header>

      <main className="main">
        <section className="hero">
          <motion.div initial={{ opacity: 0, y: 40, filter: "blur(8px)" }} animate={{ opacity: bootComplete ? 1 : 0, y: bootComplete ? 0 : 40, filter: bootComplete ? "blur(0px)" : "blur(8px)" }} transition={{ duration: 0.9, delay: 0.2 }}>
            <div className="signal"><Radio size={16} /> SIGNAL LOCKED // IT SUPPORT // CYBERSECURITY</div>
            <h1 className="glitch-title"><span>Guadalupe</span><br /><em>Salas</em></h1>
            <div className="status-line"><span>[ACCESS]</span> IT_SYSTEMS_TECHNICIAN.EXE <b>READY</b></div>
            <p className="hero-copy">IT professional focused on endpoint support, systems administration, application deployment, and cybersecurity growth. I troubleshoot, secure, document, and keep environments moving under pressure.</p>
            <div className="hero-actions">
              <motion.a href="#projects" whileHover={{ scale: 1.06, x: 4 }} whileTap={{ scale: 0.96 }}><Button>View Projects <ExternalLink size={16} /></Button></motion.a>
              <motion.a href="/Guadalupe-Salas-Resume.pdf" download="Guadalupe_Salas_Resume.pdf" whileHover={{ scale: 1.05, y: -4 }} whileTap={{ scale: 0.95 }} className="resume-download">
                <div className="resume-glow" />
                <div className="resume-panel">
                  <motion.div animate={{ x: [-100, 250] }} transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }} className="resume-shine" />
                  <Download size={20} /><div><small>ACCESS_FILE.EXE</small><strong>Download Resume</strong><small className="ready">STATUS: READY</small></div>
                </div>
              </motion.a>
              <motion.a href="#contact" whileHover={{ scale: 1.06, x: 4 }} whileTap={{ scale: 0.96 }}><Button variant="outline">Contact Me</Button></motion.a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.88, rotateX: 12 }} animate={{ opacity: bootComplete ? 1 : 0, scale: bootComplete ? 1 : 0.88, rotateX: bootComplete ? 0 : 12 }} transition={{ duration: 0.9, delay: 0.45, ease: "easeOut" }} whileHover={{ y: -8, scale: 1.015 }}>
            <div className="terminal-wrap"><div className="terminal"><div className="terminal-top"><div><i></i><i></i><i></i></div><span>NEURAL_TERMINAL</span></div><div className="terminal-body">
              <TerminalLine command="whoami" value="Guadalupe Salas — IT Systems Technician" />
              <TerminalLine command="focus" value="Cybersecurity // endpoint management // systems support" />
              <TerminalLine command="toolkit" value="AD | Azure | Intune | Jamf | VMware | Windows | macOS" />
              <TerminalLine command="status" value="Available for IT / cybersecurity opportunities" success />
              <div className="hud-grid"><HudStat icon={<Lock />} label="SEC" value="92%" /><HudStat icon={<Server />} label="SYS" value="98%" /><HudStat icon={<Zap />} label="OPS" value="ON" /></div>
            </div></div></div>
          </motion.div>
        </section>

        <motion.section id="about" className="section" variants={sectionMotion} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
          <div className="info-grid"><InfoCard icon={<Briefcase />} title="Experience" text="Hands-on IT support across business environments, endpoint troubleshooting, onboarding, systems access, hardware, software, and documentation." /><InfoCard icon={<GraduationCap />} title="Education" text="CompTIA training covering A+, Network+, Security+, Cloud+, plus ongoing cybersecurity coursework and practical labs." /><InfoCard icon={<Terminal />} title="Mission" text="To grow into cybersecurity while bringing strong support, ownership, communication, and problem-solving to every environment." /></div>
        </motion.section>

        <motion.section id="skills" className="section" variants={sectionMotion} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}><SectionTitle label="Skill Matrix" title="Technical Skills" /><div className="skills-grid">{skills.map((skill, index) => <motion.div key={skill} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.03 }} className="skill"><span>{skill}</span><b>0{(index % 9) + 1}</b></motion.div>)}</div></motion.section>

        <motion.section className="section" variants={sectionMotion} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}><SectionTitle label="Work History" title="Experience" /><div className="exp-list">{experience.map((item, index) => <div className="exp-card" key={item.role}><div className="exp-head"><div><small>LOG_0{index + 1}</small><h3>{item.role}</h3><p>{item.company}</p></div><span>{item.time}</span></div><p>{item.desc}</p></div>)}</div></motion.section>

        <motion.section id="projects" className="section" variants={sectionMotion} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}><SectionTitle label="Build Log" title="Projects & Labs" /><div className="project-grid">{projects.map(project => <div className="project-card" key={project.title}><div className="topline" /><div className="project-content"><div className="project-head"><Code2 size={32} /><span>{project.tag}</span></div><h3>{project.title}</h3><p>{project.desc}</p></div></div>)}</div></motion.section>

        <motion.section id="contact" className="section" variants={sectionMotion} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}><div className="contact-wrap"><SectionTitle label="Open Channel" title="Contact" /><div className="contact-grid"><ContactItem icon={<Mail />} text="lupexxsalas@gmail.com" /><ContactItem icon={<Phone />} text="818-626-4279" /><ContactItem icon={<MapPin />} text="Los Angeles, CA" /></div></div></motion.section>
      </main>
    </div>
  );
}

function TerminalLine({ command, value, success }) { return <motion.div className="terminal-line" initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.45 }} viewport={{ once: true }}><p>&gt; {command}</p><span className={success ? "success" : ""}>{value}</span></motion.div>; }
function BootScreen() { const lines = ["> INITIALIZING LUPE_OS...", "> LOADING SECURITY MODULES...", "> SYNCING NETWORK SIGNAL...", "> ACCESS GRANTED"]; return <motion.div className="boot"><motion.div initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.4 }} className="boot-card"><div className="boot-head"><span>BOOT_SEQUENCE</span><b>ONLINE</b></div>{lines.map((line, index) => <motion.p key={line} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.45, duration: 0.25 }} className={index === lines.length - 1 ? "success" : ""}>{line}</motion.p>)}<div className="boot-bar"><motion.div initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 2.2, ease: "easeInOut" }} /></div></motion.div></motion.div>; }
function HudStat({ icon, label, value }) { return <div className="hud-stat"><div>{icon}</div><small>{label}</small><b>{value}</b></div>; }
function SectionTitle({ label, title }) { return <div className="section-title"><p>// {label}</p><h2>{title}</h2><div /></div>; }
function InfoCard({ icon, title, text }) { return <div className="info-card"><div className="icon-box">{icon}</div><h3>{title}</h3><p>{text}</p></div>; }
function ContactItem({ icon, text }) { return <div className="contact-item">{icon}<span>{text}</span></div>; }

createRoot(document.getElementById("root")).render(<CyberpunkPortfolio />);
