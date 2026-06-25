import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: "Frontend Development",
    skills: [
      { name: "HTML", level: 90 },
      { name: "CSS", level: 85 },
      { name: "React", level: 80 },
      { name: "Tailwind CSS", level: 85 },
      { name: "JavaScript (Basic)", level: 70 },
      { name: "TypeScript", level: 65 },
    ]
  },
  {
    title: "Programming & Backend",
    skills: [
      { name: "Java", level: 75 },
      { name: "Python", level: 70 },
      { name: "Basic SQL / Database", level: 65 },
    ]
  },
  {
    title: "Tools & Others",
    skills: [
      { name: "MS Word", level: 90 },
      { name: "MS Excel", level: 85 },
      { name: "Git & GitHub", level: 75 },
    ]
  },
  {
    title: "Soft Skills",
    skills: [
      { name: "Problem Solving", level: 85 },
      { name: "Communication", level: 80 },
      { name: "Teamwork", level: 90 },
      { name: "Quick Learning", level: 95 },
      { name: "Time Management", level: 85 },
      { name: "Adaptability", level: 90 },
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 relative bg-navy-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4 font-outfit inline-block relative"
          >
            My Skills
            <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-accent-purple to-accent-blue rounded-full"></div>
          </motion.h2>
          <p className="text-text-muted mt-4">Technologies and tools I work with</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-6 lg:p-8"
            >
              <h3 className="text-xl font-semibold text-white mb-6 font-outfit border-b border-white/10 pb-2">
                {category.title}
              </h3>
              
              <div className="space-y-5">
                {category.skills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-text-main text-sm font-medium">{skill.name}</span>
                      <span className="text-text-muted text-xs">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-navy-900 rounded-full h-2 shadow-inner overflow-hidden border border-white/5">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="h-2 rounded-full bg-gradient-to-r from-accent-purple to-accent-blue"
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
