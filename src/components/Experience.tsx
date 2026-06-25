import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4 font-outfit inline-block relative"
          >
            Experience
            <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-accent-purple to-accent-blue rounded-full"></div>
          </motion.h2>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent-purple via-accent-blue to-transparent"></div>

          {/* Experience Item */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative md:pl-20"
          >
            {/* Timeline Dot */}
            <div className="hidden md:flex absolute left-[1.6rem] top-6 w-5 h-5 rounded-full bg-navy-900 border-4 border-accent-purple z-10 items-center justify-center shadow-[0_0_10px_rgba(168,85,247,0.5)]"></div>

            <div className="glass-card p-8 hover-lift">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
                <div>
                  <h3 className="text-xl font-bold text-white font-outfit flex items-center gap-2">
                    <Briefcase size={20} className="text-accent-purple" />
                    Web Development Intern
                  </h3>
                  <h4 className="text-lg text-accent-blue font-medium mt-1">Techno Hacks Solutions</h4>
                </div>
                
                <div className="flex flex-col gap-2 text-sm text-text-muted">
                  <div className="flex items-center gap-2 bg-navy-900/50 px-3 py-1 rounded-full w-fit">
                    <Calendar size={14} />
                    <span>Internship</span>
                  </div>
                  <div className="flex items-center gap-2 bg-navy-900/50 px-3 py-1 rounded-full w-fit">
                    <MapPin size={14} />
                    <span>Remote</span>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <ul className="space-y-3 text-text-main">
                  <li className="flex items-start gap-3">
                    <span className="text-accent-purple mt-1">▹</span>
                    <span>Completed a remote web development internship at Techno Hacks Solutions.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent-purple mt-1">▹</span>
                    <span>Worked on projects using HTML, CSS, and Basic JavaScript.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent-purple mt-1">▹</span>
                    <span>Gained practical experience in frontend development and implementation.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent-purple mt-1">▹</span>
                    <span>Improved web development, project-building, and problem-solving skills.</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
