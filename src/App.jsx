import PerformanceManager from './components/PerformanceManager.jsx';
import MagneticInteractions from './components/MagneticInteractions.jsx';
import SystemBoot from './components/SystemBoot.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Experience from './components/Experience.jsx';
import Certifications from './components/Certifications.jsx';
import Resume from './components/Resume.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import Background from './components/Background.jsx';

export default function App() {
  return (
    <div className="relative">
      <SystemBoot />
      <MagneticInteractions />
      <PerformanceManager />
      <ScrollProgress />
      <Background />
      <Navbar />
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}




