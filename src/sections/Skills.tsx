import { motion } from 'framer-motion';
import { Cloud, Code2, Database, GitBranch, Layout, Mail, Server, Settings2 } from 'lucide-react';

const marqueeSkills = [
  'Salesforce', 'Apex', 'LWC', 'React.js', 'TypeScript', 'SOQL', 'Flows', 'REST APIs', 'MCAE / Pardot', 'AEM', 'Redux', 'SLDS',
];

const categories = [
  {
    title: 'Salesforce Engineering',
    eyebrow: '5+ years',
    description: 'Full-stack platform delivery from secure data architecture to polished Lightning experiences.',
    icon: Cloud,
    skills: ['Apex & Triggers', 'Lightning Web Components', 'Aura Components', 'SOQL / SOSL', 'Flows & Approvals', 'Batch & Scheduled Apex', 'Governor Limits', 'SLDS'],
  },
  {
    title: 'Frontend Engineering',
    eyebrow: '4+ years',
    description: 'Responsive, component-driven interfaces built for performance, reuse, and clarity.',
    icon: Code2,
    skills: ['React.js', 'TypeScript', 'JavaScript ES6+', 'HTML5 & CSS3', 'Redux', 'Bootstrap', 'Responsive UI', 'NPM & Webpack'],
  },
  {
    title: 'Platform & Integration',
    eyebrow: 'Enterprise systems',
    description: 'Reliable integrations, content platforms, and automation across complex ecosystems.',
    icon: Server,
    skills: ['REST APIs', 'JSON & AJAX', 'AEM', 'OpenCMS', 'MCAE / Pardot', 'Email Automation', 'SAMI / D2', 'Data Loader'],
  },
  {
    title: 'Delivery & Operations',
    eyebrow: 'Quality at scale',
    description: 'Disciplined delivery practices that keep teams aligned and production systems dependable.',
    icon: Settings2,
    skills: ['Git', 'JIRA', 'Agile / Scrum', 'Confluence', 'Security Model', 'Reports & Dashboards', 'Deployments', 'Sandbox Management'],
  },
];

const toolIcons = [Database, GitBranch, Layout, Mail];

export default function Skills() {
  return (
    <section id="expertise" className="section-padding expertise-section">
      <div className="container-max">
        <div className="section-header split-header">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-kicker">02 / Expertise</span>
            <h2 className="section-heading">Deep platform knowledge.<br /><span>Modern product thinking.</span></h2>
          </motion.div>
          <motion.p
            className="section-copy"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.12 }}
          >
            A focused toolkit for building secure Salesforce platforms, high-performing web applications, and the integrations that connect them.
          </motion.p>
        </div>
      </div>

      <div className="skills-marquee" aria-label="Technology stack">
        <div className="marquee-track">
          {[...marqueeSkills, ...marqueeSkills].map((skill, index) => (
            <span key={`${skill}-${index}`} aria-hidden={index >= marqueeSkills.length}>
              <i /> {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="container-max">
        <motion.div
          className="expertise-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.09 } } }}
        >
          {categories.map((category, index) => {
            const Icon = category.icon;
            const ToolIcon = toolIcons[index];
            return (
              <motion.article
                className="expertise-card"
                key={category.title}
                variants={{
                  hidden: { opacity: 0, y: 25 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
                }}
              >
                <div className="expertise-card-head">
                  <span className="expertise-icon"><Icon size={22} /></span>
                  <span className="expertise-number">0{index + 1}</span>
                </div>
                <p className="card-eyebrow">{category.eyebrow}</p>
                <h3>{category.title}</h3>
                <p className="expertise-description">{category.description}</p>
                <div className="skill-cloud">
                  {category.skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
                <div className="expertise-card-footer">
                  <ToolIcon size={16} />
                  <span>{category.skills.length} core capabilities</span>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
