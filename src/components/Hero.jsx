import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="section container" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          width: '100%',
          marginTop: '60px'
        }}
      >
        <div
          style={{
            width: '150px',
            height: '150px',
            borderRadius: '50%',
            border: '3px solid var(--accent-cyan)',
            padding: '4px',
            marginBottom: '2rem',
            background: 'var(--bg-color)',
            overflow: 'hidden'
          }}
        >
          <img
            src="/Ritesh.jpeg"
            alt="Ritesh Mendhe"
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
          />
        </div>

        <h1
          style={{
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            fontWeight: 700,
            marginBottom: '1rem',
            color: 'var(--text-primary)'
          }}
        >
          Ritesh Mendhe
        </h1>

        <h2 style={{ fontSize: '1.2rem', color: 'var(--accent-cyan)', marginBottom: '2rem', fontWeight: 500, letterSpacing: '0.5px' }}>
          Blockchain Developer | Full Stack Developer (MERN Stack) | AI & Machine Learning Enthusiast
        </h2>

        <div className="content-card" style={{ maxWidth: '800px', textAlign: 'left', marginBottom: '2rem' }}>
          <p className="content-text">
            I build modern web applications, secure blockchain-based systems, and intelligent AI-powered solutions that solve real-world problems. My focus is on creating scalable, efficient, and user-friendly digital products by combining strong development fundamentals with innovative technologies.
          </p>
          <p className="content-text">
            Passionate about continuous learning, I enjoy working on challenging projects that involve Web3, Artificial Intelligence, and Full Stack Development.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <a href="#projects" className="btn btn-primary">
            View Projects <ArrowRight size={18} />
          </a>
          <a href="/RiteshMendheResume.pdf" className="btn btn-outline" target="_blank" rel="noreferrer">
            <Download size={18} /> Resume
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
