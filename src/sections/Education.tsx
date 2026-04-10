import { motion } from 'framer-motion';
import {
  GraduationCap,
  Calendar,
  Award,
  BookOpen,
  Star,
  TrendingUp,
  Code2,
  Cloud,
  Layout,
} from 'lucide-react';

const education = [
  {
    degree: 'Master of Technology (M.Tech)',
    field: 'Computer Science & Engineering',
    institution: 'KCEA College of Engineering',
    university: 'JNTUH',
    location: 'Hyderabad, India',
    period: '2013 – 2016',
    grade: '80%',
    icon: GraduationCap,
    color: 'bg-blue-50 text-blue-600',
    highlights: [
      'Specialized in Software Engineering',
      'Research in Database Optimization',
      'Top 10% of graduating class',
    ],
  },
  {
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Information Technology',
    institution: 'KCEA College of Engineering',
    university: 'JNTUH',
    location: 'Hyderabad, India',
    period: '2009 – 2013',
    grade: '77%',
    icon: BookOpen,
    color: 'bg-green-50 text-green-600',
    highlights: [
      'Foundation in Programming & Algorithms',
      'Web Development Projects',
      'Database Management Systems',
    ],
  },
];

const certifications = [
  {
    name: 'Salesforce Administrator',
    issuer: 'Salesforce',
    date: 'December 2024',
    icon: Cloud,
    color: 'bg-blue-50 text-blue-600',
  },
  {
    name: 'Adobe Experience Manager',
    issuer: 'Adobe',
    date: 'February 2023',
    icon: Layout,
    color: 'bg-red-50 text-red-600',
  },
  {
    name: 'React JS Certification',
    issuer: 'Meta/Frontend Masters',
    date: 'February 2023',
    icon: Code2,
    color: 'bg-green-50 text-green-600',
  },
];

const achievements = [
  {
    title: 'On-Time Delivery',
    value: '98%',
    description: 'Delivered 15+ major releases for Infineon',
    icon: TrendingUp,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    title: 'Resolution Improvement',
    value: '45%',
    description: 'Reduced case resolution time through automation',
    icon: Star,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
  {
    title: 'Performance Boost',
    value: '40%',
    description: 'Improved page load for 2M+ monthly visitors',
    icon: TrendingUp,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    title: 'Data Accuracy',
    value: '95%',
    description: 'Achieved through validation frameworks',
    icon: Award,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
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

export default function Education() {
  return (
    <section id="education" className="section-padding bg-slate-50">
      <div className="container-max">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full badge mb-4"
          >
            Education & Credentials
          </motion.span>
          <motion.h2 
            className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Academic Background & <span className="gradient-text">Certifications</span>
          </motion.h2>
          <motion.p 
            className="text-lg text-slate-500 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            A strong educational foundation complemented by industry-recognized certifications
          </motion.p>
        </div>

        {/* Education Cards */}
        <motion.div 
          className="grid md:grid-cols-2 gap-6 mb-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {education.map((edu) => (
            <motion.div
              key={edu.degree}
              className="card p-6"
              variants={itemVariants}
            >
              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-xl ${edu.color} flex items-center justify-center flex-shrink-0`}>
                  <edu.icon className="w-7 h-7" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-slate-900 mb-1">{edu.degree}</h3>
                  <p className="text-blue-600 font-medium mb-2">{edu.field}</p>
                  <div className="space-y-1 text-sm text-slate-500 mb-3">
                    <p className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                      {edu.institution}
                    </p>
                    <p className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {edu.period}
                    </p>
                  </div>
                  
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-sm font-medium mb-3">
                    <Award className="w-4 h-4" />
                    {edu.grade}
                  </div>

                  <div className="space-y-1">
                    {edu.highlights.map((highlight, hIndex) => (
                      <div
                        key={hIndex}
                        className="flex items-start gap-2 text-sm text-slate-600"
                      >
                        <Star className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                        {highlight}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Certifications */}
        <div className="mb-10">
          <motion.h3 
            className="text-xl font-bold text-slate-900 text-center mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Professional Certifications
          </motion.h3>
          <motion.div 
            className="grid sm:grid-cols-3 gap-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {certifications.map((cert) => (
              <motion.div
                key={cert.name}
                className="card p-5 text-center"
                variants={itemVariants}
              >
                <div className={`w-14 h-14 rounded-xl ${cert.color} flex items-center justify-center mx-auto mb-4`}>
                  <cert.icon className="w-7 h-7" />
                </div>
                <h4 className="font-semibold text-slate-900 mb-1">{cert.name}</h4>
                <p className="text-sm text-slate-500 mb-2">{cert.issuer}</p>
                <div className="flex items-center justify-center gap-1 text-xs text-slate-400 mb-3">
                  <Calendar className="w-3 h-3" />
                  {cert.date}
                </div>
                <span className="inline-flex items-center gap-1 text-xs text-green-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  Verified
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Key Achievements */}
        <motion.div
          className="card p-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-xl font-bold text-slate-900 text-center mb-6">Key Achievements</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {achievements.map((achievement) => (
              <div
                key={achievement.title}
                className="text-center p-4 rounded-xl bg-slate-50 hover:bg-white hover:shadow-sm transition-all"
              >
                <div className={`w-10 h-10 rounded-lg ${achievement.bgColor} flex items-center justify-center mx-auto mb-3`}>
                  <achievement.icon className={`w-5 h-5 ${achievement.color}`} />
                </div>
                <div className={`text-2xl font-bold ${achievement.color} mb-1`}>{achievement.value}</div>
                <div className="font-medium text-slate-900 text-sm mb-1">{achievement.title}</div>
                <div className="text-xs text-slate-500">{achievement.description}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
