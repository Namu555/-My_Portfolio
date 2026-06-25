import { motion } from 'framer-motion';
import { GraduationCap, Code2, Brain, Zap } from 'lucide-react';

const highlightCards = [
  {
    icon: <GraduationCap size={24} className="text-accent-purple" />,
    title: 'Computer Science Graduate',
  },
  {
    icon: <Code2 size={24} className="text-accent-blue" />,
    title: 'MCA Student',
  },
  {
    icon: <Zap size={24} className="text-yellow-400" />,
    title: 'Web Development Intern',
  },
  {
    icon: <Brain size={24} className="text-green-400" />,
    title: 'Quick Learner & Problem Solver',
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4 font-outfit inline-block relative"
          >
            About Me
            <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-accent-purple to-accent-blue rounded-full"></div>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* About Text */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="glass-card p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-accent-purple to-accent-blue"></div>
              
              <p className="text-lg text-text-main leading-relaxed mb-6">
                I am <span className="text-white font-semibold">Namrata Namdeo Mali</span>, a Computer Science graduate and currently pursuing my MCA. I am highly passionate about frontend development, web design, and software development.
              </p>
              
              <p className="text-lg text-text-muted leading-relaxed mb-6">
                I enjoy creating clean, responsive, and user-friendly websites. My focus is always on continuously improving my technical skills through hands-on projects and proactive learning. With internship experience in web development, I have gained practical exposure to building modern web applications.
              </p>
              
              <p className="text-lg text-text-muted leading-relaxed">
                I consider myself a quick learner, hardworking, self-motivated, and enthusiastic about contributing to impactful digital projects. When I'm not coding, I'm usually exploring new design trends or expanding my knowledge of emerging technologies.
              </p>
            </div>
          </motion.div>

          {/* Highlight Cards */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, staggerChildren: 0.2 }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {highlightCards.map((card, index) => (
              <motion.div 
                key={index}
                whileHover={{ scale: 1.05 }}
                className="glass-card p-6 flex flex-col items-center text-center gap-4 hover:border-accent-purple/50 transition-colors"
              >
                <div className="p-3 rounded-full bg-navy-900 border border-white/5 shadow-inner">
                  {card.icon}
                </div>
                <h3 className="text-white font-medium text-sm">
                  {card.title}
                </h3>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
