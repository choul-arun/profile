import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Cloud,
  Code2,
  Zap,
  Layers,
  Settings,
  Mail,
  FileCode,
  GitBranch,
  Layout,
  Server,
  Shield,
} from 'lucide-react';

const skillCategories = [
  {
    title: 'Salesforce Development',
    icon: Cloud,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    skills: [
      { name: 'Apex & Triggers', level: 95 },
      { name: 'Lightning Web Components', level: 92 },
      { name: 'SOQL/SOSL', level: 90 },
      { name: 'Flows & Process Builder', level: 88 },
      { name: 'Batch & Scheduled Apex', level: 85 },
    ],
  },
  {
    title: 'Frontend Development',
    icon: Code2,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    skills: [
      { name: 'React.js', level: 90 },
      { name: 'TypeScript', level: 85 },
      { name: 'JavaScript (ES6+)', level: 92 },
      { name: 'HTML5 & CSS3', level: 95 },
      { name: 'Redux & State Management', level: 80 },
    ],
  },
  {
    title: 'Salesforce Administration',
    icon: Settings,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    skills: [
      { name: 'User Management', level: 90 },
      { name: 'Security Model & OWD', level: 88 },
      { name: 'Reports & Dashboards', level: 85 },
      { name: 'Data Loader', level: 92 },
      { name: 'Change Sets & Deployment', level: 87 },
    ],
  },
  {
    title: 'Marketing Cloud',
    icon: Mail,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
    skills: [
      { name: 'MCAE (Pardot)', level: 82 },
      { name: 'Email Marketing Automation', level: 85 },
      { name: 'Lead Scoring', level: 80 },
      { name: 'Engagement Programs', level: 78 },
    ],
  },
];

const additionalSkills = [
  { name: 'Adobe Experience Manager', icon: Layout, color: 'text-red-500' },
  { name: 'OpenCMS', icon: FileCode, color: 'text-blue-500' },
  { name: 'Git & Version Control', icon: GitBranch, color: 'text-orange-500' },
  { name: 'REST APIs', icon: Server, color: 'text-green-500' },
  { name: 'JIRA & Agile', icon: Layers, color: 'text-blue-500' },
  { name: 'Governor Limits', icon: Shield, color: 'text-purple-500' },
  { name: 'SLDS', icon: Zap, color: 'text-yellow-500' },
  { name: 'Bootstrap', icon: Layout, color: 'text-indigo-500' },
];

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay * 50);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (barRef.current) observer.observe(barRef.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={barRef} className="mb-3">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-medium text-slate-700">{name}</span>
        <span className="text-sm text-blue-600 font-medium">{level}%</span>
      </div>
      <div className="skill-bar-bg">
        <motion.div
          className="skill-bar-fill"
          initial={{ width: 0 }}
          animate={{ width: isVisible ? `${level}%` : 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}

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

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-white">
      <div className="container-max">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full badge mb-4"
          >
            My Expertise
          </motion.span>
          <motion.h2 
            className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Skills & <span className="gradient-text">Technologies</span>
          </motion.h2>
          <motion.p 
            className="text-lg text-slate-500 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            A comprehensive toolkit built over 8+ years of professional experience
          </motion.p>
        </div>

        {/* Skills Grid */}
        <motion.div 
          className="grid md:grid-cols-2 gap-6 mb-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              className="card p-6"
              variants={itemVariants}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-10 h-10 rounded-lg ${category.bgColor} flex items-center justify-center`}>
                  <category.icon className={`w-5 h-5 ${category.color}`} />
                </div>
                <h3 className="font-semibold text-slate-900">{category.title}</h3>
              </div>
              <div>
                {category.skills.map((skill, skillIndex) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    delay={catIndex * 5 + skillIndex}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Skills */}
        <motion.div
          className="card p-6 mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="font-semibold text-slate-900 mb-5 text-center">Additional Skills & Tools</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {additionalSkills.map((skill) => (
              <div
                key={skill.name}
                className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-lg border border-slate-200 hover:border-blue-300 transition-colors"
              >
                <skill.icon className={`w-4 h-4 ${skill.color}`} />
                <span className="text-sm font-medium text-slate-700">{skill.name}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          className="grid sm:grid-cols-3 gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          {[
            { name: 'Salesforce Administrator', date: 'Dec 2024', icon: Cloud, color: 'bg-blue-50 text-blue-600' },
            { name: 'Adobe Experience Manager', date: 'Feb 2023', icon: Layout, color: 'bg-red-50 text-red-600' },
            { name: 'React JS Certification', date: 'Feb 2023', icon: Code2, color: 'bg-green-50 text-green-600' },
          ].map((cert) => (
            <div key={cert.name} className="card p-5 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-lg ${cert.color} flex items-center justify-center`}>
                <cert.icon className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-medium text-slate-900 text-sm">{cert.name}</h4>
                <p className="text-xs text-slate-500">{cert.date}</p>
                <span className="inline-flex items-center gap-1 mt-1 text-xs text-green-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  Verified
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
