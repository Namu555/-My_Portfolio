import { motion } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import { FiGithub as Github, FiMail as Mail, FiLinkedin as Linkedin, FiFileText as FileText, FiArrowRight as ArrowRight } from 'react-icons/fi';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20 overflow-hidden relative">
      {/* Background decorations */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-purple/20 rounded-full blur-3xl -z-10 mix-blend-screen"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-blue/20 rounded-full blur-3xl -z-10 mix-blend-screen"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left mt-10 lg:mt-0"
          >
            <h2 className="text-accent-purple font-medium text-lg mb-4 tracking-wide uppercase">
              Welcome to my portfolio
            </h2>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-outfit mb-4 leading-tight">
              Hi, I'm <span className="gradient-text">Namrata Mali</span>
            </h1>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-text-main mb-6 h-12">
              <Typewriter
                words={[
                  'Frontend Developer',
                  'Web Developer',
                  'Python Developer',
                  'Computer Science Graduate',
                  'MCA Student'
                ]}
                loop={true}
                cursor
                cursorStyle="_"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1000}
              />
            </h2>
            <p className="text-text-muted text-base sm:text-lg mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              I am a passionate and hardworking Computer Science graduate and MCA student with a strong interest in frontend development, web design, and building user-friendly digital experiences. I enjoy creating responsive websites, learning new technologies, and improving my development skills through practical projects.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
              <a 
                href="#projects" 
                className="group relative px-8 py-3 rounded-full bg-gradient-to-r from-accent-purple to-accent-blue text-white font-medium overflow-hidden hover-lift w-full sm:w-auto flex items-center justify-center gap-2"
              >
                <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
                View Projects <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="/resume.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-8 py-3 rounded-full border-2 border-accent-purple text-accent-purple font-medium hover:bg-accent-purple/10 transition-colors w-full sm:w-auto flex items-center justify-center gap-2"
              >
                <FileText size={18} /> Download Resume
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center lg:justify-start gap-6">
              <a href="https://github.com/Namu555" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-white hover:-translate-y-1 transition-all">
                <Github size={24} />
              </a>
              <a href="mailto:malinamrata555@gmail.com" className="text-text-muted hover:text-white hover:-translate-y-1 transition-all">
                <Mail size={24} />
              </a>
              <a href="https://www.linkedin.com/in/namrata-mali-9748732a9/" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-white hover:-translate-y-1 transition-all">
                <Linkedin size={24} />
              </a>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 relative max-w-md mx-auto lg:max-w-none"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 mx-auto">
              {/* Glowing ring behind */}
              <div className="absolute inset-0 rounded-full border-2 border-accent-purple/30 shadow-[0_0_50px_rgba(168,85,247,0.4)] animate-[spin_10s_linear_infinite]"></div>
              
              {/* Actual Image */}
              <div className="absolute inset-2 rounded-full overflow-hidden border-4 border-navy-800 bg-navy-800">
                <img 
                  src="/profile.png" 
                  alt="Namrata Namdeo Mali" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating Tech Badges */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 -left-6 glass-card px-4 py-2 flex items-center gap-2"
              >
                <span className="text-accent-blue font-semibold">React</span>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-10 -right-6 glass-card px-4 py-2 flex items-center gap-2"
              >
                <span className="text-yellow-400 font-semibold">JavaScript</span>
              </motion.div>

              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 -left-12 glass-card px-4 py-2 flex items-center gap-2"
              >
                <span className="text-orange-500 font-semibold">HTML/CSS</span>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-2/3 -right-8 glass-card px-4 py-2 flex items-center gap-2"
              >
                <span className="text-green-400 font-semibold">Python</span>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
