import { motion } from 'framer-motion';
import { ArrowUpRight, Gauge, Layers3, ShieldCheck, Users } from 'lucide-react';

const outcomes = [
  {
    value: '45%',
    label: 'Faster case resolution',
    detail: 'IntelliSmart service automation',
    icon: Gauge,
  },
  {
    value: '40%',
    label: 'Page-load improvement',
    detail: 'Infineon global web platform',
    icon: Layers3,
  },
  {
    value: '95%',
    label: 'Data accuracy achieved',
    detail: 'Salesforce validation framework',
    icon: ShieldCheck,
  },
  {
    value: '28%',
    label: 'CSAT improvement',
    detail: 'Smarter support operations',
    icon: Users,
  },
];

const strengths = [
  ['Platform architecture', 'Data models, automation, security, integrations, and governor-limit-aware Apex.'],
  ['Experience engineering', 'Responsive React and LWC interfaces designed for clarity, speed, and adoption.'],
  ['Business translation', 'Stakeholder needs converted into scalable systems and measurable outcomes.'],
];

export default function About() {
  return (
    <section id="impact" className="section-padding section-surface">
      <div className="container-max">
        <div className="impact-intro">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <span className="section-kicker">01 / Impact</span>
            <h2 className="section-heading">Engineering outcomes,<br /><span>not just features.</span></h2>
          </motion.div>
          <motion.div
            className="impact-copy"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.12 }}
          >
            <p>
              Over eight years, I have built at the intersection of enterprise CRM and modern frontend engineering—architecting reliable Salesforce solutions while creating React experiences used at global scale.
            </p>
            <a href="#experience">Follow the career journey <ArrowUpRight size={16} /></a>
          </motion.div>
        </div>

        <motion.div
          className="outcomes-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
        >
          {outcomes.map(({ value, label, detail, icon: Icon }, index) => (
            <motion.article
              className="outcome-card"
              key={label}
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
            >
              <div className="outcome-topline">
                <span>0{index + 1}</span>
                <Icon size={20} />
              </div>
              <strong>{value}</strong>
              <h3>{label}</h3>
              <p>{detail}</p>
            </motion.article>
          ))}
        </motion.div>

        <div className="strengths-panel">
          <div className="strengths-label">
            <span>How I create value</span>
            <p>From architecture to adoption</p>
          </div>
          <div className="strengths-list">
            {strengths.map(([title, description], index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
