import React from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Calendar,
  MapPin,
  ChevronRight,
  TrendingUp,
  Users,
  Code2,
  Database,
  Zap,
} from 'lucide-react';

const experiences = [
  {
    company: 'CRITICALRIVER TECHNOLOGIES',
    location: 'Hyderabad, India',
    role: 'Senior Software Engineer',
    period: 'January 2021 – Present',
    type: 'Full-time',
    projects: [
      {
        name: 'SkillSync – Enterprise Skills Management',
        period: 'April 2025 – Present',
        achievements: [
          'Architected 15+ custom objects with complex relationships, reducing data redundancy by 40%',
          'Engineered 8+ reusable Lightning Web Components, improving user adoption by 35%',
          'Developed Apex Classes processing 10,000+ records daily with sub-2-second response times',
          'Implemented data quality framework achieving 95% accuracy, eliminating 200+ duplicates monthly',
        ],
        tech: ['Apex', 'LWC', 'Flows', 'SOQL'],
      },
      {
        name: 'IntelliSmart – Smart Agent Ticketing System',
        client: 'IntelliSmart Infrastructure Pvt Ltd',
        period: 'January 2024 – March 2025',
        achievements: [
          'Led 15+ stakeholder workshops, reducing case resolution time by 45%',
          'Designed 10+ custom objects tracking 5,000+ monthly tickets',
          'Automated 80% of routine case handling with Flows and Approval Processes',
          'Built backend processing 150,000+ records monthly with 99.9% uptime',
        ],
        tech: ['Apex', 'LWC', 'Flows', 'Batch Jobs'],
      },
      {
        name: 'Infineon Web Platform',
        client: 'Infineon Technologies AG',
        period: 'January 2021 – December 2023',
        achievements: [
          'Architected 50+ responsive web pages using React.js and TypeScript',
          'Served 2M+ monthly visitors across 30+ countries with 40% performance improvement',
          'Integrated AEM and OpenCMS, reducing content update time from 3 days to 4 hours',
          'Streamlined workflows for 200+ stakeholders across 4 time zones',
        ],
        tech: ['React.js', 'TypeScript', 'AEM', 'REST APIs'],
      },
    ],
  },
  {
    company: 'ABSYZ',
    location: 'Hyderabad, India',
    role: 'UI Developer',
    period: 'September 2018 – January 2021',
    type: 'Full-time',
    highlights: [
      'Developed 20+ interactive UIs using React.js and Redux',
      'Improved code reusability by 45% with component-based architecture',
      'Reduced bug reports by 30% through rigorous testing',
      'Delivered pixel-perfect implementations with 95%+ client satisfaction',
    ],
    tech: ['React.js', 'Redux', 'Bootstrap', 'REST APIs'],
  },
  {
    company: 'GSS INFOTECH LIMITED',
    location: 'Hyderabad, India',
    role: 'Software Engineer',
    period: 'December 2016 – December 2017',
    type: 'Full-time',
    highlights: [
      'Contributed to 10+ successful project deliveries using Agile',
      'Participated in code reviews and unit testing',
      'Ensured high-quality deliverables with minimal production defects',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Agile'],
  },
];

const iconMap: Record<string, React.ElementType> = {
  'Apex': Database,
  'LWC': Code2,
  'Flows': Zap,
  'SOQL': Database,
  'Batch Jobs': TrendingUp,
  'React.js': Code2,
  'TypeScript': Code2,
  'AEM': Briefcase,
  'REST APIs': Zap,
  'Redux': Code2,
  'Bootstrap': Briefcase,
  'HTML': Code2,
  'CSS': Code2,
  'JavaScript': Code2,
  'Agile': Users,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function Experience() {
  return (
    <section id="experience" className="section-padding bg-slate-50">
      <div className="container-max">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full badge mb-4"
          >
            Career Journey
          </motion.span>
          <motion.h2 
            className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Professional <span className="gradient-text">Experience</span>
          </motion.h2>
          <motion.p 
            className="text-lg text-slate-500 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            A track record of delivering impactful solutions across enterprise platforms
          </motion.p>
        </div>

        {/* Timeline */}
        <motion.div 
          className="space-y-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {experiences.map((exp) => (
            <motion.div
              key={exp.company}
              className="card p-6 md:p-8"
              variants={itemVariants}
            >
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="icon-box-blue">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">{exp.company}</h3>
                      <p className="text-blue-600 font-medium">{exp.role}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 mt-2">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {exp.location}
                    </span>
                  </div>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-600 w-fit">
                  {exp.type}
                </span>
              </div>

              {/* Projects or Highlights */}
              {exp.projects ? (
                <div className="space-y-5">
                  {exp.projects.map((project) => (
                    <div key={project.name} className="border-l-2 border-blue-200 pl-4">
                      <h4 className="font-semibold text-slate-900 mb-1 flex items-center gap-2">
                        {project.name}
                        <ChevronRight className="w-4 h-4 text-blue-500" />
                      </h4>
                      {project.client && (
                        <p className="text-sm text-slate-500 mb-1">{project.client}</p>
                      )}
                      <p className="text-xs text-slate-400 mb-2">{project.period}</p>
                      <ul className="space-y-1.5">
                        {project.achievements.map((achievement, achIndex) => (
                          <li key={achIndex} className="text-sm text-slate-600 flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                            {achievement}
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {project.tech.map((tech) => {
                          const IconComponent = iconMap[tech];
                          return (
                            <span
                              key={tech}
                              className="tag"
                            >
                              {IconComponent && <IconComponent className="w-3 h-3" />}
                              {tech}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div>
                  <ul className="space-y-2 mb-4">
                    {(exp.highlights || []).map((highlight, hIndex) => (
                      <li key={hIndex} className="text-sm text-slate-600 flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {(exp.tech || []).map((tech) => {
                      const IconComponent = iconMap[tech];
                      return (
                        <span
                          key={tech}
                          className="tag"
                        >
                          {IconComponent && <IconComponent className="w-3 h-3" />}
                          {tech}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
