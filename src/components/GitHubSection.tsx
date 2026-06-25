import { motion } from 'framer-motion';
import { FiGithub as Github, FiExternalLink as ExternalLink } from 'react-icons/fi';

export default function GitHubSection() {
  return (
    <section id="github" className="py-20 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-card p-10 md:p-16 text-center relative overflow-hidden"
        >
          {/* Background Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/5 rounded-full blur-3xl -z-10"></div>
          
          <Github size={64} className="mx-auto text-white mb-6" />
          
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-outfit">
            Check Out My GitHub
          </h2>
          
          <p className="text-lg text-text-muted mb-8 max-w-2xl mx-auto">
            I actively maintain my GitHub profile where you can explore my 
            <span className="text-white font-medium"> development projects</span>, 
            <span className="text-white font-medium"> frontend work</span>, 
            <span className="text-white font-medium"> learning projects</span>, and 
            <span className="text-white font-medium"> practice repositories</span>.
          </p>

          <a 
            href="https://github.com/Namu555" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-navy-900 font-bold hover:bg-gray-200 transition-colors hover-lift shadow-lg"
          >
            Visit GitHub <ExternalLink size={20} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
