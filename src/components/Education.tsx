import { motion } from 'framer-motion';
import { BookOpen, Award } from 'lucide-react';

const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Currently Pursuing",
    duration: "Status: Ongoing",
    score: null,
  },
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "R. C. Patel Arts, Commerce and Science College, Shirpur-Dhule",
    duration: "2021 – 2024",
    score: "CGPA: 9.15",
  },
  {
    degree: "Higher Secondary Education",
    institution: "H.R. Patel Junior College, Shirpur",
    duration: "2021",
    score: "Percentage: 83.67%",
  },
  {
    degree: "Secondary Education",
    institution: "SSR Kanya Vidhyalay, Shirpur",
    duration: "2019",
    score: "Percentage: 77.60%",
  }
];

export default function Education() {
  return (
    <section id="education" className="py-20 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4 font-outfit inline-block relative"
          >
            Education
            <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-accent-purple to-accent-blue rounded-full"></div>
          </motion.h2>
        </div>

        <div className="space-y-8">
          {education.map((edu, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-6 md:p-8 flex flex-col md:flex-row gap-6 md:items-center hover-lift"
            >
              <div className="flex-shrink-0 w-16 h-16 rounded-full bg-navy-900 flex items-center justify-center border-2 border-accent-purple/50 shadow-[0_0_15px_rgba(168,85,247,0.2)]">
                <BookOpen className="text-accent-purple" size={28} />
              </div>
              
              <div className="flex-grow">
                <h3 className="text-xl font-bold text-white mb-2">{edu.degree}</h3>
                <h4 className="text-lg text-text-main mb-1">{edu.institution}</h4>
                <p className="text-sm text-text-muted flex items-center gap-4">
                  <span>{edu.duration}</span>
                  {edu.score && (
                    <span className="flex items-center gap-1 text-accent-blue font-medium">
                      <Award size={14} /> {edu.score}
                    </span>
                  )}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
