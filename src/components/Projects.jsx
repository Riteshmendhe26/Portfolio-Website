import React from 'react';
import { motion } from 'framer-motion';

const Projects = () => {
  const projects = [
    {
      title: "Smart Resume Analyzer (AI Powered)",
      desc1: "An AI-based web application designed to evaluate resumes and provide intelligent suggestions for improvement. The system analyzes resume content using Natural Language Processing techniques and identifies missing skills, formatting issues, grammar errors, and overall resume quality.",
      desc2: "The application extracts text from PDF and DOCX files and processes the content using machine learning techniques. The system provides suggestions that help users optimize their resumes according to job requirements and ATS compatibility.",
      features: [
        "Automatic resume text extraction",
        "NLP based skill analysis",
        "Resume quality scoring",
        "Grammar and readability suggestions",
        "Real-time improvement recommendations"
      ],
      tech: ["Python", "Flask", "Pandas", "Matplotlib", "Natural Language Processing", "Groq AI API"]
    },
    {
      title: "LifeLedger – Blockchain Based Organ Donation and Matching System",
      desc1: "A decentralized application designed to create a transparent and secure organ donation registry system. The platform stores essential donor and patient information on the blockchain, ensuring data integrity and preventing unauthorized modifications.",
      desc2: "The system generates unique Medical IDs for donors and patients and uses smart contract logic to match compatible donor and patient pairs based on organ type and blood group. The platform also includes notification functionality to inform users when a match is found.",
      features: [
        "Blockchain based donor and patient registration",
        "Unique Medical ID auto generation",
        "Smart contract data storage",
        "Secure matching algorithm",
        "Decentralized identity management",
        "Email notification integration",
        "User friendly registration interface"
      ],
      tech: ["Solidity", "Web3.js", "JavaScript", "Hardhat", "Ganache", "HTML", "CSS"]
    },
    {
      title: "Chatverse – Decentralized Chat Platform",
      desc1: "A blockchain powered chat application that enables secure and censorship-resistant communication. The platform uses wallet authentication to verify user identity and stores chat messages on blockchain to ensure transparency and data integrity.",
      desc2: "The project demonstrates integration of Web3 authentication with real-time communication functionality and decentralized data storage.",
      features: [
        "Wallet based login using MetaMask",
        "Blockchain stored chat messages",
        "Decentralized communication",
        "Secure user authentication",
        "Minimal and clean UI design"
      ],
      tech: ["Solidity", "Web3.js", "Node.js", "JavaScript"]
    },
    {
      title: "Fake Product Identification using Blockchain",
      desc1: "A blockchain-based system designed to detect counterfeit products using QR code verification. Each product is assigned a unique QR code which is stored on blockchain using smart contracts. Users can scan the QR code to verify product authenticity.",
      desc2: "This system demonstrates how blockchain can be used to improve supply chain transparency and reduce counterfeit products.",
      features: [
        "Unique QR code generation",
        "Blockchain product verification",
        "Tamper-proof product data",
        "Secure product tracking system"
      ],
      tech: ["Solidity", "Hardhat", "Ganache", "Web3.js", "JavaScript"]
    },
    {
      title: "Student Score Predictor",
      desc1: "A machine learning project designed to predict student performance based on study patterns and learning data. The system uses regression algorithms to analyze patterns and generate predictions.",
      desc2: "This project helped strengthen understanding of data preprocessing, visualization, and machine learning model development.",
      features: [
        "Dataset preprocessing",
        "Data visualization",
        "Prediction model implementation",
        "Understanding regression concepts"
      ],
      tech: ["Python", "Pandas", "Matplotlib", "Machine Learning"]
    }
  ];

  return (
    <section id="projects" className="section container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">
          Selected <span className="text-gradient">Projects</span>
        </h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {projects.map((project, idx) => (
            <div key={idx} className="content-card" style={{ marginBottom: '0' }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem', color: 'var(--accent-cyan)' }}>
                {project.title}
              </h3>
              
              <p className="content-text">{project.desc1}</p>
              <p className="content-text">{project.desc2}</p>
              
              <div style={{ marginTop: '2rem', marginBottom: '2rem' }}>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '1rem' }}>
                  Key Features:
                </h4>
                <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', color: 'var(--text-secondary)' }}>
                  {project.features.map((feature, i) => (
                    <li key={i} style={{ marginBottom: '0.5rem' }}>{feature}</li>
                  ))}
                </ul>
              </div>

              <div style={{ paddingTop: '1.5rem', borderTop: '1px solid var(--card-border)' }}>
                <h4 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '1rem' }}>
                  Technologies Used:
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {project.tech.map((tech, i) => (
                    <span key={i} className="badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
