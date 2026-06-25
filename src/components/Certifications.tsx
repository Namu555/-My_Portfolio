import { motion } from 'framer-motion';
import { Award, Star } from 'lucide-react';

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 relative bg-navy-900/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4 font-outfit inline-block relative"
          >
            Certifications & Activities
            <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-accent-purple to-accent-blue rounded-full"></div>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Certifications Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 hover-lift"
          >
            <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
              <Award className="text-accent-purple" size={28} />
              <h3 className="text-2xl font-bold text-white font-outfit">Certifications</h3>
            </div>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-accent-purple mt-1">▹</span>
                <span className="text-text-main text-lg flex flex-col items-start gap-2">
                  German Language Pass Certificate
                  <a href="/german-certificate.jpg" target="_blank" rel="noopener noreferrer" className="text-sm px-3 py-1 bg-accent-purple/20 text-accent-purple rounded-full hover:bg-accent-purple hover:text-white transition-colors">
                    View Certificate
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent-purple mt-1">▹</span>
                <span className="text-text-main text-lg">Web Development Internship Certificate</span>
              </li>
            </ul>
          </motion.div>

          {/* Extra Activities Card */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 hover-lift"
          >
            <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
              <Star className="text-accent-blue" size={28} />
              <h3 className="text-2xl font-bold text-white font-outfit">Extra Activities</h3>
            </div>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-accent-blue mt-1">▹</span>
                <span className="text-text-main text-lg">Participated in college-level poster presentation at RCPACS College, Shirpur</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent-blue mt-1">▹</span>
                <span className="text-text-main text-lg">Interested in learning new technologies and languages</span>
              </li>
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
