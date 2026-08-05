import { motion } from 'framer-motion';
import {
  ArrowDown,
  Cloud,
  Code2,
  Database,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Workflow,
} from 'lucide-react';

const socialLinks = [
  { icon: Github, label: 'GitHub', href: 'https://github.com/choul-arun' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/in/choularunkumar' },
  { icon: Mail, label: 'Email', href: 'mailto:choularun@gmail.com' },
];

const heroStats = [
  { value: '8', suffix: ' years', label: 'Engineering experience' },
  { value: '150K+', suffix: '', label: 'Records processed monthly' },
  { value: '2M+', suffix: '', label: 'Monthly platform visitors' },
  { value: '99.9%', suffix: '', label: 'System uptime delivered' },
];

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="ambient-glow glow-one" aria-hidden="true" />
      <div className="ambient-glow glow-two" aria-hidden="true" />

      <div className="container-max hero-content">
        <div className="hero-layout">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="eyebrow">
              <span className="status-pulse" aria-hidden="true" />
              Senior Software Engineer
              <span className="eyebrow-divider" />
              <MapPin size={14} /> Hyderabad, India
            </div>

            <p className="hero-name">CHOUL ARUN KUMAR</p>
            <h1>
              Building enterprise systems that <span>move business forward.</span>
            </h1>
            <p className="hero-summary">
              I unite <strong>Salesforce platform depth</strong> with <strong>modern React engineering</strong> to turn complex workflows into fast, scalable products with measurable impact.
            </p>

            <div className="hero-actions">
              <a className="button-primary" href="#work">
                Explore my work <ArrowDown size={17} />
              </a>
              <a
                className="button-secondary"
                href={`${import.meta.env.BASE_URL}Choul-Arun-Kumar-Resume.pdf`}
                download
              >
                <Download size={17} /> Download résumé
              </a>
            </div>

            <div className="hero-footer-row">
              <div className="social-row" aria-label="Social links">
                {socialLinks.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={label}
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
              <span className="hero-specialties">Salesforce · LWC · Apex · React · TypeScript</span>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual-wrap"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Salesforce and React enterprise architecture illustration"
            role="img"
          >
            <div className="architecture-visual">
              <div className="architecture-grid" aria-hidden="true" />
              <div className="orbit orbit-outer" aria-hidden="true">
                <span className="orbit-node node-cloud"><Cloud size={20} /></span>
                <span className="orbit-node node-code"><Code2 size={20} /></span>
              </div>
              <div className="orbit orbit-inner" aria-hidden="true">
                <span className="orbit-node node-data"><Database size={18} /></span>
                <span className="orbit-node node-flow"><Workflow size={18} /></span>
              </div>

              <motion.div
                className="architecture-core"
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className="core-label"><span /> Architecture core</span>
                <h2>Salesforce <em>×</em> React</h2>
                <p>Scalable platforms. Human-first interfaces.</p>
                <div className="signal-bars" aria-hidden="true">
                  {[42, 68, 54, 88, 72, 100, 82].map((height, index) => (
                    <span key={index} style={{ height: `${height}%` }} />
                  ))}
                </div>
                <div className="core-status">
                  <span>Systems online</span>
                  <strong>99.9%</strong>
                </div>
              </motion.div>

              <motion.div
                className="floating-metric metric-one"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Database size={16} />
                <span><strong>10K+</strong> records / day</span>
              </motion.div>
              <motion.div
                className="floating-metric metric-two"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Workflow size={16} />
                <span><strong>&lt;2 sec</strong> response time</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="hero-stats"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.6 }}
        >
          {heroStats.map((stat) => (
            <div className="hero-stat" key={stat.label}>
              <strong>{stat.value}<span>{stat.suffix}</span></strong>
              <p>{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      <a className="scroll-cue" href="#impact" aria-label="Scroll to impact section">
        <span>Scroll to explore</span>
        <ArrowDown size={15} />
      </a>
    </section>
  );
}
