import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import GitHubSection from './components/GitHubSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-navy-900 min-h-screen text-text-main font-sans selection:bg-accent-purple/30 selection:text-white relative overflow-hidden">
      
      {/* Global Background Decorations */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-accent-purple/5 blur-[120px]"></div>
        <div className="absolute bottom-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-accent-blue/5 blur-[120px]"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Certifications />
          <GitHubSection />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
