import { motion } from 'framer-motion';
import { FiGithub as Github, FiExternalLink as ExternalLink, FiCode as Code } from 'react-icons/fi';

const projects = [
  {
    title: "Crop Recommendation Web Application",
    description: "Built a responsive Crop Recommendation Web Application to help users get smart agricultural suggestions based on data-driven insights. Integrated Supabase for authentication and AI/Weather APIs for dynamic crop recommendations and guidance. Added a chatbot-style assistance feature with focus on multilingual usability.",
    image: "https://images.unsplash.com/photo-1592982537447-6f2c6a0ff2e3?q=80&w=800&auto=format&fit=crop",
    techStack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "PostgreSQL", "AI APIs", "Weather APIs"],
    github: "https://github.com/Namu555/crop-recommendation.git",
    live: "#",
  },
  {
    title: "Health Prediction Application",
    description: "Built a Health Prediction Application / Patient Manager for managing patient blood test records digitally and generating health-related predictions or remarks based on medical values such as glucose, haemoglobin, cholesterol, and other test parameters.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800&auto=format&fit=crop",
    techStack: ["React", "CSS", "JavaScript", "Node.js"], // Placeholder stack if not fully specified
    github: "https://github.com/Namu555/Health-Prediction.git",
    live: "#",
  },
  {
    title: "Myntra Homepage Clone",
    description: "Built a responsive Myntra homepage clone. Designed the header, navigation menu, search bar, product layout, and footer while focusing on clean UI design, responsiveness, and real e-commerce homepage structure.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop",
    techStack: ["HTML", "CSS"],
    github: "https://github.com/Namu555", // Using general profile since specific repo wasn't given
    live: "#",
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 relative bg-navy-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4 font-outfit inline-block relative"
          >
            Featured Projects
            <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-accent-purple to-accent-blue rounded-full"></div>
          </motion.h2>
          <p className="text-text-muted mt-4">Some things I've built</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className="glass-card group overflow-hidden flex flex-col h-full"
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-navy-900/40 group-hover:bg-transparent transition-colors duration-300 z-10"></div>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Project Content */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-2 mb-3 text-accent-purple">
                  <Code size={18} />
                  <span className="text-sm font-semibold tracking-wider uppercase">Project</span>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-accent-blue transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-text-muted text-sm leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech, i) => (
                    <span 
                      key={i} 
                      className="px-2 py-1 text-xs font-medium text-accent-blue bg-accent-blue/10 rounded-md border border-accent-blue/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-4 mt-auto pt-4 border-t border-white/5">
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-text-main hover:text-white transition-colors"
                  >
                    <Github size={18} />
                    <span className="text-sm font-medium">Code</span>
                  </a>
                  {project.live !== "#" && (
                    <a 
                      href={project.live} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-text-main hover:text-white transition-colors"
                    >
                      <ExternalLink size={18} />
                      <span className="text-sm font-medium">Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
