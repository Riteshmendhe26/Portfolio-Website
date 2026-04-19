import React from 'react';
import { motion } from 'framer-motion';

const Experience = () => {
  const experiences = [
    {
      role: "Blockchain Developer Intern",
      company: "Estatos Startup",
      desc: "Worked on development of a blockchain-based real estate platform that uses tokenization concepts to represent digital property assets. Contributed to smart contract logic and implementation of decentralized workflows.",
      responsibilities: [
        "Developed and tested smart contracts using Solidity",
        "Worked with Hardhat and Ganache for local blockchain testing",
        "Implemented decentralized logic for secure data storage",
        "Collaborated with team members to improve DApp functionality",
        "Improved understanding of Web3 authentication and contract deployment"
      ]
    },
    {
      role: "Full Stack Web Development Intern",
      company: "Bartr Labs",
      desc: "Worked on real-world web application modules and responsive UI components. Contributed to frontend design improvements and backend integration tasks.",
      responsibilities: [
        "Developed responsive user interfaces using HTML CSS and JavaScript",
        "Improved website layout and user experience",
        "Worked on real project structures and UI components",
        "Optimized performance and improved code structure",
        "Gained experience in professional development workflow"
      ]
    },
    {
      role: "Web Development Intern",
      company: "InternPe",
      desc: "Worked on foundational web development concepts and practical application building tasks.",
      responsibilities: [
        "Developed responsive web pages",
        "Worked on frontend UI components",
        "Improved understanding of application structure",
        "Strengthened problem solving and debugging skills"
      ]
    }
  ];

  return (
    <section id="experience" className="section container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">
          Professional <span className="text-gradient">Experience</span>
        </h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {experiences.map((exp, idx) => (
            <div key={idx} className="content-card" style={{ marginBottom: '0' }}>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
                {exp.role}
              </h3>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 500, color: 'var(--accent-blue)', marginBottom: '1.5rem' }}>
                {exp.company}
              </h4>
              
              <p className="content-text" style={{ marginBottom: '1.5rem' }}>
                {exp.desc}
              </p>
              
              <div>
                <h5 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.8rem' }}>
                  Responsibilities:
                </h5>
                <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', color: 'var(--text-secondary)' }}>
                  {exp.responsibilities.map((item, i) => (
                    <li key={i} style={{ marginBottom: '0.4rem' }}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
