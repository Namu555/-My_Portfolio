import { FiGithub as Github, FiMail as Mail, FiLinkedin as Linkedin, FiArrowUp as ArrowUp } from 'react-icons/fi';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-navy-900 border-t border-white/10 pt-16 pb-8 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          
          <div className="text-center md:text-left">
            <a href="#home" className="text-2xl font-outfit font-bold text-white tracking-wider inline-block mb-4">
              N<span className="text-accent-purple">M</span>.
            </a>
            <p className="text-text-muted max-w-sm">
              Building beautiful, responsive, and user-friendly digital experiences.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-6">
            <div className="flex items-center gap-6">
              <a href="https://github.com/Namu555" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-white transition-colors">
                <Github size={20} />
              </a>
              <a href="mailto:malinamrata555@gmail.com" className="text-text-muted hover:text-white transition-colors">
                <Mail size={20} />
              </a>
              <a href="https://www.linkedin.com/in/namrata-mali-9748732a9/" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-white transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
            
            <button 
              onClick={scrollToTop}
              className="flex items-center gap-2 text-sm text-text-muted hover:text-accent-purple transition-colors group"
            >
              Back to top 
              <span className="p-2 rounded-full bg-white/5 group-hover:bg-accent-purple/20 transition-colors">
                <ArrowUp size={16} />
              </span>
            </button>
          </div>
          
        </div>

        <div className="border-t border-white/5 pt-8 text-center text-sm text-text-muted flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} Namrata Namdeo Mali. All Rights Reserved.</p>
          <div className="flex gap-4">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
