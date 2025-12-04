import React from 'react';
import { motion } from 'framer-motion';
import { FaDownload, FaArrowRight } from 'react-icons/fa';
import { fadeInUp, slideInLeft, slideInRight, bounceIn } from '../utils/animations';

// Import your profile picture
import profilePic from '../assets/anime-me.png';



const Hero = () => {
  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.8,
        ease: [0.25, 0.1, 0.25, 1]
      }
    })
  };

  return (
    <section id="home" className="hero section">
      <div className="container">
        <div className="hero-content">
          <motion.div 
            className="hero-text"
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
          >
            <motion.h1 
              className="hero-title"
              variants={textVariants}
              custom={0}
            >
              Hi, I'm <motion.span 
                className="highlight"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ 
                  delay: 0.5,
                  type: "spring",
                  stiffness: 100
                }}
              >
                Shady
              </motion.span>
            </motion.h1>
            
            <motion.h2 
              className="hero-subtitle"
              variants={textVariants}
              custom={1}
            >
              Frontend Developer
            </motion.h2>
            
            <motion.p 
              className="hero-description"
              variants={textVariants}
              custom={2}
            >
              I create beautiful, functional, and user-centered digital experiences. 
              Specializing in modern frontend technologies with a focus on performance 
              and accessibility.
            </motion.p>
            
            <motion.div 
              className="hero-actions"
              variants={textVariants}
              custom={3}
            >
              <a href="#projects" className="btn btn-secondary">
                View My Work <FaArrowRight />
              </a>
              <a href="/resume.pdf" download className="btn btn-outline">
                Download CV <FaDownload />
              </a>
            </motion.div>
          </motion.div>

          <motion.div 
            className="hero-image"
            initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ 
              delay: 0.5,
              duration: 1,
              type: "spring",
              stiffness: 50
            }}
            whileHover={{ 
              scale: 1.05,
              rotate: 2,
              transition: { duration: 0.3 }
            }}
          >
            <div className="profile-container">
              <motion.img 
                src={profilePic} 
                alt="Shady - Frontend Developer"
                className="profile-image"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ 
                  delay: 0.8,
                  duration: 0.6,
                  ease: "easeOut"
                }}
                whileHover={{ 
                  scale: 1.02,
                  transition: { duration: 0.2 }
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;