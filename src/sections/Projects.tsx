import { motion } from 'framer-motion';
import { BarChart3, CloudCog, Gauge, Layers3, ShieldCheck, TicketCheck, Users } from 'lucide-react';

const projects = [
  {
    number: '01',
    name: 'SkillSync',
    type: 'Enterprise skills management',
    description: 'A scalable Salesforce platform that brings skills data, quality controls, and employee competency workflows into one coherent system.',
    icon: Layers3,
    accent: 'cyan',
    metrics: [
      { value: '15+', label: 'Custom objects' },
      { value: '+35%', label: 'User adoption' },
      { value: '<2 sec', label: 'Response time' },
    ],
    highlights: ['40% less data redundancy', '8+ reusable Lightning components', '95% data accuracy'],
    tech: ['Salesforce', 'Apex', 'LWC', 'Flows', 'SOQL'],
  },
  {
    number: '02',
    name: 'IntelliSmart Ticketing',
    type: 'Service operations automation',
    description: 'A Salesforce ticketing solution that streamlines case handling, supports SLA visibility, and gives agents real-time operational insight.',
    icon: TicketCheck,
    accent: 'blue',
    metrics: [
      { value: '-45%', label: 'Resolution time' },
      { value: '80%', label: 'Case automation' },
      { value: '99.9%', label: 'System uptime' },
    ],
    highlights: ['5,000+ tickets tracked monthly', '150,000+ records processed monthly', '28% CSAT improvement'],
    tech: ['Apex', 'LWC', 'Flows', 'Batch Apex', 'Dashboards'],
  },
  {
    number: '03',
    name: 'Infineon Web Platform',
    type: 'Global semiconductor experience',
    description: 'A responsive React and CMS ecosystem supporting a worldwide product catalog, application content, and distributed content teams.',
    icon: CloudCog,
    accent: 'violet',
    metrics: [
      { value: '2M+', label: 'Monthly visitors' },
      { value: '30+', label: 'Countries served' },
      { value: '+40%', label: 'Page performance' },
    ],
    highlights: ['50+ responsive pages delivered', '500+ CMS-managed product pages', 'Update time reduced from 3 days to 4 hours'],
    tech: ['React.js', 'TypeScript', 'AEM', 'OpenCMS', 'REST APIs'],
  },
];

const metricIcons = [Gauge, BarChart3, ShieldCheck, Users];

export default function Projects() {
  return (
    <section id="work" className="section-padding work-section">
      <div className="container-max">
        <div className="section-header split-header">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-kicker">04 / Selected work</span>
            <h2 className="section-heading">Built for scale.<br /><span>Measured by impact.</span></h2>
          </motion.div>
          <motion.p
            className="section-copy"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.12 }}
          >
            Three enterprise programs that show how thoughtful architecture and product engineering translate into business results.
          </motion.p>
        </div>

        <div className="projects-stack">
          {projects.map((project, projectIndex) => {
            const Icon = project.icon;
            return (
              <motion.article
                className={`project-feature project-${project.accent}`}
                key={project.name}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.6 }}
              >
                <div className="project-main">
                  <div className="project-identity">
                    <span className="project-number">{project.number}</span>
                    <span className="project-icon"><Icon size={27} /></span>
                  </div>
                  <p className="card-eyebrow">{project.type}</p>
                  <h3>{project.name}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="tag-row project-tags">
                    {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
                  </div>
                </div>

                <div className="project-results">
                  <div className="project-metrics">
                    {project.metrics.map((metric, metricIndex) => {
                      const MetricIcon = metricIcons[(projectIndex + metricIndex) % metricIcons.length];
                      return (
                        <div key={metric.label}>
                          <MetricIcon size={16} />
                          <strong>{metric.value}</strong>
                          <span>{metric.label}</span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="project-highlights">
                    <span>Outcome highlights</span>
                    <ul>
                      {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                    </ul>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
