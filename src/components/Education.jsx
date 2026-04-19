import React from 'react';
import { motion } from 'framer-motion';

const Education = () => {
  return (
    <section id="education" className="section container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">
          Education & <span className="text-gradient">Achievements</span>
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3rem' }}>
          
          {/* Education */}
          <div>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '2rem', color: 'var(--text-primary)' }}>Education</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="content-card" style={{ marginBottom: '0', padding: '2rem' }}>
                <h4 style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-primary)' }}>Bachelor of Technology in Industrial IoT</h4>
                <p style={{ color: 'var(--accent-blue)', fontWeight: 500, marginBottom: '0.5rem' }}>St Vincent Pallotti College of Engineering and Technology | 2022 – 2026</p>
                <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', color: 'var(--text-secondary)' }}>
                  <li>Maintaining consistent academic performance with CGPA around 8.0</li>
                  <li>Developed strong technical foundation in Blockchain development, Full Stack development, AI and ML</li>
                  <li>Actively participated in technical events, internships and real world projects</li>
                </ul>
              </div>

              <div className="content-card" style={{ marginBottom: '0', padding: '2rem' }}>
                <h4 style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-primary)' }}>Higher Secondary Certificate HSC</h4>
                <p style={{ color: 'var(--accent-blue)', fontWeight: 500, marginBottom: '0.5rem' }}>Seth Kesrimal Porwal College Kamptee | 2021 – 2022</p>
                <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', color: 'var(--text-secondary)' }}>
                  <li>Scored 75 percent</li>
                  <li>Balanced academic performance with extracurricular participation</li>
                </ul>
              </div>

              <div className="content-card" style={{ marginBottom: '0', padding: '2rem' }}>
                <h4 style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-primary)' }}>Secondary School Certificate SSC</h4>
                <p style={{ color: 'var(--accent-blue)', fontWeight: 500, marginBottom: '0.5rem' }}>Sree Narayana Vidyalaya Kanhan | 2019 – 2020</p>
                <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', color: 'var(--text-secondary)' }}>
                  <li>Scored 85 percent</li>
                  <li>Maintained consistent academic performance</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '2rem', color: 'var(--text-primary)' }}>Certifications</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="content-card" style={{ marginBottom: '0', padding: '2rem' }}>
                <h4 style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-primary)' }}>Master Course in Blockchain Adoption 2.0</h4>
                <p style={{ color: 'var(--accent-cyan)', fontWeight: 500, marginBottom: '0.5rem' }}>Udemy</p>
                <p className="content-text">Gained understanding of blockchain fundamentals, smart contracts and decentralized applications.</p>
              </div>

              <div className="content-card" style={{ marginBottom: '0', padding: '2rem' }}>
                <h4 style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-primary)' }}>Java Masterclass Complete Guide</h4>
                <p style={{ color: 'var(--accent-cyan)', fontWeight: 500, marginBottom: '0.5rem' }}>Udemy</p>
                <p className="content-text">Learned core Java programming concepts, object oriented programming and problem solving.</p>
              </div>
            </div>
          </div>

          {/* Leadership & Activities */}
          <div>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '2rem', color: 'var(--text-primary)' }}>Leadership & Activities</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="content-card" style={{ marginBottom: '0', padding: '2rem' }}>
                <h4 style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-primary)' }}>Anti Ragging Head Student Council</h4>
                <p className="content-text" style={{ marginTop: '0.5rem' }}>Responsible for maintaining a safe and supportive environment for students. Worked with faculty coordinators to implement guidelines and conduct awareness activities.</p>
              </div>
              
              <div className="content-card" style={{ marginBottom: '0', padding: '2rem' }}>
                <h4 style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-primary)' }}>Grievance Head INSIGHT Cultural Event</h4>
                <p className="content-text" style={{ marginTop: '0.5rem' }}>Handled student concerns, coordinated between teams and ensured smooth execution of large scale college event activities.</p>
              </div>

              <div className="content-card" style={{ marginBottom: '0', padding: '2rem' }}>
                <h4 style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-primary)' }}>Overall Mentor XTASY Event</h4>
                <p className="content-text" style={{ marginTop: '0.5rem' }}>Guided team members in planning, coordination and execution of departmental technical event activities.</p>
              </div>

              <div className="content-card" style={{ marginBottom: '0', padding: '2rem' }}>
                <h4 style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-primary)' }}>Technical Team Member TECHNEX</h4>
                <p className="content-text" style={{ marginTop: '0.5rem' }}>Worked in technical team responsible for event setup, coordination and participant support.</p>
              </div>

              <div className="content-card" style={{ marginBottom: '0', padding: '2rem' }}>
                <h4 style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-primary)' }}>NCC Cadet</h4>
                <p className="content-text" style={{ marginTop: '0.5rem' }}>Completed NCC training which helped develop discipline, leadership, teamwork and confidence.</p>
              </div>
            </div>
          </div>

        </div>
      </motion.div>
    </section>
  );
};

export default Education;
