import { motion } from 'framer-motion';
import { Award, BookOpen, CalendarDays, Cloud, Code2, GraduationCap, LayoutTemplate } from 'lucide-react';

const education = [
  {
    degree: 'Master of Technology',
    shortDegree: 'M.Tech',
    field: 'Computer Science & Engineering',
    period: '2013 — 2016',
    grade: '80%',
    icon: GraduationCap,
  },
  {
    degree: 'Bachelor of Technology',
    shortDegree: 'B.Tech',
    field: 'Information Technology',
    period: '2009 — 2013',
    grade: '77%',
    icon: BookOpen,
  },
];

const certifications = [
  { name: 'Salesforce Administrator', date: 'December 2024', icon: Cloud },
  { name: 'Adobe Experience Manager', date: 'February 2023', icon: LayoutTemplate },
  { name: 'React JS', date: 'February 2023', icon: Code2 },
];

export default function Education() {
  return (
    <section id="education" className="section-padding education-section">
      <div className="container-max">
        <div className="section-header centered-header">
          <motion.span
            className="section-kicker"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            05 / Education & credentials
          </motion.span>
          <motion.h2
            className="section-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
          >
            Strong foundations.<br /><span>Continuous growth.</span>
          </motion.h2>
        </div>

        <motion.div
          className="education-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {education.map(({ degree, shortDegree, field, period, grade, icon: Icon }) => (
            <motion.article
              className="degree-card"
              key={degree}
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
              }}
            >
              <div className="degree-top">
                <span className="degree-icon"><Icon size={24} /></span>
                <span className="degree-grade"><Award size={14} /> {grade}</span>
              </div>
              <p className="card-eyebrow">{shortDegree}</p>
              <h3>{degree}</h3>
              <h4>{field}</h4>
              <div className="degree-institution">
                <strong>KCEA (Keshav Memorial College of Engineering)</strong>
                <span>Hyderabad · Affiliated to JNTUH</span>
              </div>
              <p className="degree-period"><CalendarDays size={15} /> {period}</p>
            </motion.article>
          ))}
        </motion.div>

        <div className="credentials-layout">
          <motion.div
            className="certifications-panel"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="panel-heading">
              <span>Professional credentials</span>
              <small>Focused learning across the core stack</small>
            </div>
            <div className="certification-list">
              {certifications.map(({ name, date, icon: Icon }, index) => (
                <div key={name}>
                  <span className="cert-icon"><Icon size={19} /></span>
                  <span className="cert-number">0{index + 1}</span>
                  <p><strong>{name}</strong><small>{date}</small></p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="achievement-panel"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <span className="achievement-label"><Award size={16} /> Delivery highlight</span>
            <div>
              <strong>15+</strong>
              <span>major releases</span>
            </div>
            <p>Delivered for Infineon with a <strong>98% on-time completion rate.</strong></p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
