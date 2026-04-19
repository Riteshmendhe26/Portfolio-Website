import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["JavaScript", "Python", "Java"]
    },
    {
      title: "Frontend Development",
      skills: ["HTML5", "CSS3", "Tailwind CSS", "React.js", "Responsive Web Design", "UI Component Development"]
    },
    {
      title: "Backend Development",
      skills: ["Node.js", "Express.js", "Flask", "REST API Development"]
    },
    {
      title: "Database",
      skills: ["MongoDB", "Database Design", "Data Handling"]
    },
    {
      title: "Blockchain Development",
      skills: ["Solidity", "Web3.js", "Hardhat", "Ganache", "Smart Contract Development", "Decentralized Applications (DApps)", "Wallet Authentication", "On-chain Data Storage"]
    },
    {
      title: "Artificial Intelligence & Machine Learning",
      skills: ["Python", "Pandas", "Matplotlib", "Natural Language Processing (NLP)", "Data Preprocessing", "Prediction Models", "Groq AI Integration"]
    },
    {
      title: "Tools & Technologies",
      skills: ["Git", "GitHub", "VS Code", "API Integration", "JSON", "Debugging", "Version Control"]
    },
    {
      title: "Core Concepts",
      skills: ["Data Structures basics", "Object Oriented Programming", "Web Application Architecture", "Problem Solving"]
    }
  ];

  return (
    <section id="skills" className="section container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">
          Technical <span className="text-gradient">Skills</span>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {skillCategories.map((category, idx) => (
            <div key={idx} className="content-card" style={{ marginBottom: '0', padding: '2rem' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
                {category.title}
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {category.skills.map((skill, i) => (
                  <span key={i} className="badge">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
