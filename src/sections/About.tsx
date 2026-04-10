import { motion } from 'framer-motion';
import { 
  Target, 
  Rocket, 
  Users, 
  Award,
  TrendingUp,
  Code2,
  Cloud,
  Database,
} from 'lucide-react';

const highlights = [
  {
    icon: Target,
    title: 'Problem Solver',
    description: 'Transforming complex business requirements into elegant technical solutions',
    color: 'icon-box-blue',
  },
  {
    icon: Rocket,
    title: 'Performance Driven',
    description: 'Optimized systems processing 150K+ records with 99.9% uptime',
    color: 'icon-box-red',
  },
  {
    icon: Users,
    title: 'Team Leader',
    description: 'Led cross-functional teams delivering projects with 98% on-time rate',
    color: 'icon-box-green',
  },
  {
    icon: Award,
    title: 'Quality Focused',
    description: 'Achieved 95% data accuracy through comprehensive validation frameworks',
    color: 'icon-box-yellow',
  },
];

const techStack = [
  { icon: Cloud, name: 'Salesforce', level: 'Expert' },
  { icon: Code2, name: 'React.js', level: 'Advanced' },
  { icon: Database, name: 'Apex', level: 'Expert' },
  { icon: TrendingUp, name: 'LWC', level: 'Expert' },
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

export default function About() {
  return (
    <section id="about" className="section-padding bg-slate-50">
      <div className="container-max">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full badge mb-4"
          >
            About Me
          </motion.span>
          <motion.h2 
            className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Passionate About Creating{' '}
            <span className="gradient-text">Impactful Solutions</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Left Column - About Text */}
          <motion.div 
            className="space-y-5"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.p className="text-lg text-slate-600 leading-relaxed" variants={itemVariants}>
              Results-driven <span className="font-semibold text-slate-900">Senior Software Engineer</span> with 8 years of progressive experience delivering high-impact CRM and web solutions. I bring dual expertise in full-stack Salesforce development and React.js frontend engineering.
            </motion.p>
            
            <motion.p className="text-lg text-slate-600 leading-relaxed" variants={itemVariants}>
              My journey has been marked by architecting scalable Salesforce solutions, implementing Pardot (MCAE) automation, and building responsive React applications that drive measurable business growth.
            </motion.p>

            <motion.p className="text-lg text-slate-600 leading-relaxed" variants={itemVariants}>
              From reducing case resolution time by <span className="font-semibold text-blue-600">45%</span> to improving page load performance by <span className="font-semibold text-green-600">40%</span> for platforms serving 2M+ monthly visitors.
            </motion.p>

            {/* Tech Stack */}
            <motion.div className="pt-4" variants={itemVariants}>
              <h3 className="text-sm uppercase tracking-wider text-slate-400 mb-4">Core Technologies</h3>
              <div className="flex flex-wrap gap-3">
                {techStack.map((tech) => (
                  <div
                    key={tech.name}
                    className="flex items-center gap-3 px-4 py-3 bg-white rounded-lg border border-slate-200 hover:border-blue-300 transition-colors"
                  >
                    <div className="icon-box-blue">
                      <tech.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-medium text-slate-900">{tech.name}</div>
                      <div className="text-xs text-slate-500">{tech.level}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Highlights Grid */}
          <motion.div 
            className="grid sm:grid-cols-2 gap-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {highlights.map((highlight) => (
              <motion.div
                key={highlight.title}
                className="card p-5"
                variants={itemVariants}
              >
                <div className={`${highlight.color} mb-4`}>
                  <highlight.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{highlight.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {highlight.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats Bar */}
        <motion.div
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          {[
            { value: '98%', label: 'On-time Delivery', color: 'text-blue-600' },
            { value: '45%', label: 'Resolution Time Reduced', color: 'text-green-600' },
            { value: '40%', label: 'Performance Improved', color: 'text-purple-600' },
            { value: '95%', label: 'Data Accuracy', color: 'text-orange-600' },
          ].map((stat) => (
            <div key={stat.label} className="stat-card">
              <div className={`text-2xl font-bold ${stat.color} mb-1`}>{stat.value}</div>
              <div className="text-sm text-slate-500">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
