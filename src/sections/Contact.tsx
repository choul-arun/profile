import { motion } from 'framer-motion';
import { ArrowUpRight, Download, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

const contactLinks = [
  {
    icon: Mail,
    label: 'Email',
    value: 'choularun@gmail.com',
    href: 'mailto:choularun@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91-9032826255',
    href: 'tel:+919032826255',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: '/in/choularunkumar',
    href: 'https://linkedin.com/in/choularunkumar',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: '@choul-arun',
    href: 'https://github.com/choul-arun',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-glow" aria-hidden="true" />
      <div className="container-max">
        <motion.div
          className="contact-panel"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
        >
          <div className="contact-main">
            <span className="section-kicker">06 / Let's connect</span>
            <h2>Have a platform to scale or an experience to ship?</h2>
            <p>
              I bring Salesforce architecture, React engineering, and enterprise delivery together. If that is what your team needs, let's start a conversation.
            </p>
            <div className="contact-actions">
              <a className="button-primary" href="mailto:choularun@gmail.com?subject=Portfolio%20inquiry">
                Start a conversation <ArrowUpRight size={18} />
              </a>
              <a className="button-secondary" href={`${import.meta.env.BASE_URL}Choul-Arun-Kumar-Resume.pdf`} download>
                <Download size={17} /> Download résumé
              </a>
            </div>
            <div className="location-line"><MapPin size={16} /> Hyderabad, India</div>
          </div>

          <div className="contact-links">
            {contactLinks.map(({ icon: Icon, label, value, href }, index) => (
              <motion.a
                href={href}
                key={label}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.12 + index * 0.06 }}
              >
                <span className="contact-link-icon"><Icon size={19} /></span>
                <span><small>{label}</small><strong>{value}</strong></span>
                <ArrowUpRight className="contact-arrow" size={18} />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
