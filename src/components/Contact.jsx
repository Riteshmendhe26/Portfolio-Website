import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section id="contact" className="section container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title" style={{ textAlign: 'center', borderBottom: 'none' }}>
          Get In <span className="text-gradient">Touch</span>
        </h2>
        
        <div className="content-card" style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
          <p className="content-text" style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
            I am open to internship, full-time, and freelance opportunities in Full Stack Development, Blockchain Development, and AI based projects.
          </p>
          <p className="content-text" style={{ marginBottom: '3rem' }}>
            Feel free to connect with me for collaboration, project discussions, or technical opportunities.
          </p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', textAlign: 'left' }}>
            
            <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--card-border)' }}>
              <h4 style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Email</h4>
              <a href="mailto:riteshmendhe2602@gmail.com" style={{ color: 'var(--accent-cyan)', fontWeight: 500, wordBreak: 'break-all' }}>
                riteshmendhe2602@gmail.com
              </a>
            </div>

            <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--card-border)' }}>
              <h4 style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>LinkedIn</h4>
              <a href="https://linkedin.com/in/ritesh-mendhe-209225294" target="_blank" rel="noreferrer" style={{ color: 'var(--accent-blue)', fontWeight: 500, wordBreak: 'break-all' }}>
                linkedin.com/in/ritesh-mendhe-209225294
              </a>
            </div>

            <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--card-border)' }}>
              <h4 style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>GitHub</h4>
              <a href="https://github.com/Riteshmendhe26" target="_blank" rel="noreferrer" style={{ color: 'var(--text-primary)', fontWeight: 500, wordBreak: 'break-all' }}>
                github.com/Riteshmendhe26
              </a>
            </div>

            <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--card-border)' }}>
              <h4 style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Location</h4>
              <p style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                Nagpur, India
              </p>
            </div>

          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
