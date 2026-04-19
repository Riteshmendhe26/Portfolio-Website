import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="section container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">
          About <span className="text-gradient">Me</span>
        </h2>
        
        <div className="content-card">
          <p className="content-text">
            I am a final-year engineering student specializing in Industrial Internet of Things (IIoT), with strong practical experience in Full Stack Web Development, Blockchain technology, and emerging knowledge in Artificial Intelligence and Machine Learning.
          </p>
          <p className="content-text">
            My technical journey started with web development fundamentals and gradually evolved into building complete applications that integrate frontend design, backend logic, and database functionality. Over time, I developed a strong interest in Blockchain technology because of its potential to create transparent, secure, and decentralized systems.
          </p>
          <p className="content-text">
            I have built multiple decentralized applications (DApps) using Solidity, Hardhat, Ganache, and Web3.js, where I implemented smart contracts, managed on-chain data, and created seamless user interaction between frontend and blockchain networks. Through these projects, I gained a deep understanding of decentralized architecture, smart contract lifecycle, and Web3 authentication mechanisms.
          </p>
          <p className="content-text">
            Along with Blockchain development, I am actively exploring Artificial Intelligence and Machine Learning to understand how intelligent systems can automate decision-making and provide predictive insights. I have developed machine learning based applications such as resume analysis systems and prediction models using Python libraries like Pandas and Matplotlib. I have also worked with Natural Language Processing techniques to analyze textual data and generate useful insights.
          </p>
          <p className="content-text">
            I also have strong exposure to Full Stack Development through internships and project work, where I designed responsive user interfaces, implemented backend logic, and improved overall application performance. These experiences helped me understand how real-world software systems are designed, developed, and optimized.
          </p>
          <p className="content-text">
            Apart from technical skills, I have taken leadership responsibilities in student organizations and college-level events, which helped me develop communication skills, teamwork ability, and problem-solving mindset.
          </p>
          <p className="content-text">
            My long-term goal is to become a highly skilled Full Stack and Blockchain developer who builds innovative products that create real-world impact. I am committed to continuous learning and consistently improving my technical and analytical abilities.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
