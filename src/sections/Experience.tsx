import { motion } from 'framer-motion';
import { BriefcaseBusiness, Building2, CalendarDays, MapPin } from 'lucide-react';

type Project = {
  name: string;
  period: string;
  summary: string;
  highlights: string[];
  tech: string[];
};

type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  summary: string;
  projects?: Project[];
  highlights?: string[];
  tech?: string[];
};

const experiences: ExperienceItem[] = [
  {
    company: 'CriticalRiver Technologies Pvt Ltd',
    role: 'Senior Software Engineer',
    period: 'January 2021 — Present',
    location: 'Hyderabad, India',
    current: true,
    summary: 'Delivering Salesforce platforms and global web experiences across skills management, smart ticketing, and semiconductor technology.',
    projects: [
      {
        name: 'SkillSync',
        period: 'Apr 2025 — Present',
        summary: 'Enterprise skills management platform on Salesforce.',
        highlights: [
          'Architected 15+ custom objects, reducing data redundancy by 40%.',
          'Built 8+ reusable LWCs, improving user adoption by 35%.',
          'Processes 10,000+ records daily with sub-2-second responses.',
        ],
        tech: ['Apex', 'LWC', 'Flows', 'SOQL'],
      },
      {
        name: 'IntelliSmart',
        period: 'Jan 2024 — Mar 2025',
        summary: 'Smart agent ticketing and service automation system.',
        highlights: [
          'Reduced resolution time by 45% and improved CSAT by 28%.',
          'Automated 80% of routine case handling across 5,000+ monthly tickets.',
          'Processed 150,000+ records monthly with 99.9% uptime.',
        ],
        tech: ['Apex', 'LWC', 'Batch Apex', 'Approvals'],
      },
      {
        name: 'Infineon Web Platform',
        period: 'Jan 2021 — Dec 2023',
        summary: 'Global semiconductor product and application platform.',
        highlights: [
          'Built 50+ responsive pages for 2M+ monthly visitors in 30+ countries.',
          'Improved page-load performance by 40% with reusable React patterns.',
          'Enabled management of 500+ pages through AEM and OpenCMS.',
        ],
        tech: ['React.js', 'TypeScript', 'AEM', 'REST APIs'],
      },
    ],
  },
  {
    company: 'ABSYZ',
    role: 'UI Developer',
    period: 'September 2018 — January 2021',
    location: 'Hyderabad, India',
    summary: 'Built responsive interfaces and reusable frontend systems in close partnership with design and backend teams.',
    highlights: [
      'Developed 20+ React and Redux interfaces, increasing code reuse by 45%.',
      'Reduced bug reports by 30% and API-driven load times by 25%.',
      'Delivered responsive implementations with 95%+ client satisfaction.',
    ],
    tech: ['React.js', 'Redux', 'JavaScript', 'Bootstrap', 'REST APIs'],
  },
  {
    company: 'GSS Infotech Limited',
    role: 'Software Engineer',
    period: 'December 2016 — December 2017',
    location: 'Hyderabad, India',
    summary: 'Contributed across the software delivery lifecycle in Agile teams, building a foundation in quality engineering and collaborative delivery.',
    highlights: [
      'Contributed to 10+ successful project deliveries.',
      'Supported code reviews, unit testing, debugging, and production quality.',
      'Implemented application features with HTML, CSS, and JavaScript.',
    ],
    tech: ['JavaScript', 'HTML5', 'CSS3', 'Agile'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-padding experience-section">
      <div className="container-max">
        <div className="section-header centered-header">
          <motion.span
            className="section-kicker"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            03 / Experience
          </motion.span>
          <motion.h2
            className="section-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
          >
            Eight years of turning<br /><span>complexity into momentum.</span>
          </motion.h2>
        </div>

        <div className="career-timeline">
          {experiences.map((experience, experienceIndex) => (
            <motion.article
              className="career-entry"
              key={experience.company}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55 }}
            >
              <div className="timeline-rail" aria-hidden="true">
                <span className={experience.current ? 'current' : ''}>{experienceIndex + 1}</span>
              </div>

              <div className="career-card">
                <header className="career-header">
                  <div className="career-company">
                    <span className="company-icon"><Building2 size={21} /></span>
                    <div>
                      <div className="company-title-row">
                        <h3>{experience.company}</h3>
                        {experience.current && <span className="current-pill"><i /> Current</span>}
                      </div>
                      <p>{experience.role}</p>
                    </div>
                  </div>
                  <div className="career-meta">
                    <span><CalendarDays size={15} /> {experience.period}</span>
                    <span><MapPin size={15} /> {experience.location}</span>
                  </div>
                </header>

                <p className="career-summary">{experience.summary}</p>

                {experience.projects ? (
                  <div className="role-projects">
                    {experience.projects.map((project, index) => (
                      <div className="role-project" key={project.name}>
                        <div className="role-project-head">
                          <span>0{index + 1}</span>
                          <small>{project.period}</small>
                        </div>
                        <h4>{project.name}</h4>
                        <p>{project.summary}</p>
                        <ul>
                          {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                        </ul>
                        <div className="tag-row">
                          {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="previous-role-content">
                    <ul>
                      {experience.highlights?.map((highlight) => <li key={highlight}>{highlight}</li>)}
                    </ul>
                    <div className="tag-row">
                      {experience.tech?.map((tech) => <span key={tech}>{tech}</span>)}
                    </div>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="experience-note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <BriefcaseBusiness size={18} />
          <span>Experience spanning Salesforce architecture, product UI, CMS platforms, integrations, and Agile delivery.</span>
        </motion.div>
      </div>
    </section>
  );
}
