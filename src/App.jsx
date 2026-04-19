import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Mail } from 'lucide-react';
import './index.css';

function App() {
  return (
    <div className="App">
      {/* Fixed Modern Background */}
      <div className="fixed-background">
        <div className="bg-orb orb-1"></div>
        <div className="bg-orb orb-2"></div>
      </div>

      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Contact />
      
      <footer style={{ padding: '3rem 0', textAlign: 'center', borderTop: '1px solid var(--card-border)', marginTop: '4rem', background: 'var(--bg-color)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '1.5rem' }}>
            <a href="https://linkedin.com/in/ritesh-mendhe-209225294" target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)' }}>
              <FaLinkedin size={24} />
            </a>
            <a href="https://github.com/Riteshmendhe26" target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)' }}>
              <FaGithub size={24} />
            </a>
            <a href="mailto:riteshmendhe2602@gmail.com" target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)' }}>
              <Mail size={24} />
            </a>
          </div>
          <p style={{ color: 'var(--text-secondary)' }}>
            © {new Date().getFullYear()} Ritesh Mendhe. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
