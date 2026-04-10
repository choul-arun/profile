import { motion } from 'framer-motion';
import {
  ExternalLink,
  Github,
  Layers,
  Zap,
  TrendingUp,
  Users,
  Database,
  Code2,
  Cloud,
  Shield,
  BarChart3,
  Clock,
} from 'lucide-react';

const projects = [
  {
    name: 'SkillSync Platform',
    description: 'Enterprise-grade skills management platform built on Salesforce, enabling organizations to track, manage, and develop employee competencies at scale.',
    icon: Layers,
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-600',
    metrics: [
      { label: 'Data Reduction', value: '40%', icon: TrendingUp },
      { label: 'User Adoption', value: '+35%', icon: Users },
      { label: 'Daily Records', value: '10K+', icon: Database },
    ],
    tech: ['Salesforce', 'Apex', 'LWC', 'Flows', 'SOQL'],
    features: [
      '15+ custom objects with complex relationships',
      '8+ reusable Lightning Web Components',
      'Comprehensive data quality framework',
      'Sub-2-second response times',
    ],
  },
  {
    name: 'IntelliSmart Ticketing',
    description: 'AI-powered smart agent ticketing system that automates case management and provides real-time analytics for support teams.',
    icon: Zap,
    iconBg: 'bg-purple-50',
    iconColor: 'text-purple-600',
    metrics: [
      { label: 'Resolution Time', value: '-45%', icon: Clock },
      { label: 'Automation', value: '80%', icon: TrendingUp },
      { label: 'Uptime', value: '99.9%', icon: Shield },
    ],
    tech: ['Apex', 'LWC', 'Flows', 'Batch Jobs', 'Reports'],
    features: [
      '5,000+ monthly tickets tracked',
      'Real-time analytics dashboard',
      'SLA compliance monitoring',
      '150K+ records processed monthly',
    ],
  },
  {
    name: 'Infineon Web Platform',
    description: 'Global semiconductor product catalog serving millions of visitors with responsive design and seamless CMS integration.',
    icon: Cloud,
    iconBg: 'bg-green-50',
    iconColor: 'text-green-600',
    metrics: [
      { label: 'Monthly Visitors', value: '2M+', icon: Users },
      { label: 'Performance', value: '+40%', icon: TrendingUp },
      { label: 'Countries', value: '30+', icon: BarChart3 },
    ],
    tech: ['React.js', 'TypeScript', 'AEM', 'OpenCMS', 'REST APIs'],
    features: [
      '50+ responsive web pages',
      'Lazy loading optimization',
      'CMS integration for 500+ pages',
      'Multi-timezone support',
    ],
  },
  {
    name: 'SAMI Integration Hub',
    description: 'Custom frontend interface for SAMI tool integration with D2 document management platform, streamlining enterprise workflows.',
    icon: Code2,
    iconBg: 'bg-orange-50',
    iconColor: 'text-orange-600',
    metrics: [
      { label: 'Stakeholders', value: '200+', icon: Users },
      { label: 'Time Zones', value: '4', icon: Clock },
      { label: 'Efficiency', value: '+60%', icon: TrendingUp },
    ],
    tech: ['React.js', 'JavaScript', 'REST APIs', 'SAMI', 'D2'],
    features: [
      'Parameter configuration UI',
      'Product registration workflows',
      'Real-time data synchronization',
      'Cross-platform compatibility',
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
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

export default function Projects() {
  return (
    <section id="projects" className="section-padding bg-white">
      <div className="container-max">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full badge mb-4"
          >
            Featured Work
          </motion.span>
          <motion.h2 
            className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Key Projects & <span className="gradient-text">Achievements</span>
          </motion.h2>
          <motion.p 
            className="text-lg text-slate-500 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            A showcase of enterprise solutions that delivered measurable business impact
          </motion.p>
        </div>

        {/* Projects Grid */}
        <motion.div 
          className="grid md:grid-cols-2 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.name}
              className="card overflow-hidden group"
              variants={itemVariants}
            >
              {/* Header */}
              <div className="p-6 border-b border-slate-100">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl ${project.iconBg} flex items-center justify-center`}>
                    <project.icon className={`w-6 h-6 ${project.iconColor}`} />
                  </div>
                  <div className="flex gap-2">
                    <a
                      href="#"
                      className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    <a
                      href="#"
                      className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{project.name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Metrics */}
              <div className="px-6 py-4 bg-slate-50 border-b border-slate-100">
                <div className="grid grid-cols-3 gap-4">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="text-center">
                      <metric.icon className="w-4 h-4 text-slate-400 mx-auto mb-1" />
                      <div className="text-lg font-bold text-slate-900">{metric.value}</div>
                      <div className="text-xs text-slate-500">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Features */}
                <ul className="space-y-2">
                  {project.features.map((feature, fIndex) => (
                    <li
                      key={fIndex}
                      className="flex items-start gap-2 text-sm text-slate-600"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All CTA */}
        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <a
            href="https://github.com/choul-arun"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <Github className="w-5 h-5" />
            View More on GitHub
            <ExternalLink className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
