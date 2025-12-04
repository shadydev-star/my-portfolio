import React, { useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import './../styles/App.css';

const Skills = () => {
  const skills = [
    { name: 'JavaScript', level: 90, category: 'Language' },
    { name: 'React.js', level: 85, category: 'Framework' },
    { name: 'HTML/CSS', level: 95, category: 'Frontend' },
    { name: 'TypeScript', level: 75, category: 'Language' },
    { name: 'Node.js', level: 70, category: 'Backend' },
    { name: 'Git/GitHub', level: 85, category: 'Tools' },
    { name: 'Redux', level: 80, category: 'State Management' },
    { name: 'SASS/SCSS', level: 75, category: 'Styling' },
    { name: 'Webpack', level: 65, category: 'Build Tools' },
    { name: 'Jest', level: 70, category: 'Testing' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1
      }
    }
  };

  return (
    <section id="skills" className="skills section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.8,
            ease: [0.25, 0.1, 0.25, 1]
          }}
          viewport={{ once: true, margin: "-50px" }}
        >
          Skills & Technologies
        </motion.h2>
        
        <motion.p 
          className="section-subtitle"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.8, 
            delay: 0.2,
            ease: [0.25, 0.1, 0.25, 1]
          }}
          viewport={{ once: true, margin: "-50px" }}
        >
          Here's a breakdown of my technical skills and proficiency levels
        </motion.p>

        <motion.div 
          className="skills-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {skills.map((skill, index) => (
            <SkillBar 
              key={index} 
              skill={skill} 
              index={index}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Individual Skill Bar Component
const SkillBar = ({ skill, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { 
    triggerOnce: true,
    threshold: 0.2,
    margin: "0px 0px -80px 0px"
  });

  const [currentLevel, setCurrentLevel] = useState(0);
  const [progressWidth, setProgressWidth] = useState(0);

  // Single animation that controls both percentage and progress bar
  useEffect(() => {
    if (isInView) {
      const duration = 1800;
      const startTime = Date.now();
      const startValue = 0;
      const endValue = skill.level;
      
      const animate = () => {
        const now = Date.now();
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Smooth easing function
        const easeOut = 1 - Math.pow(1 - progress, 3);
        
        const currentValue = Math.floor(startValue + (endValue - startValue) * easeOut);
        
        setCurrentLevel(currentValue);
        setProgressWidth(currentValue);
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          // Ensure we end at exact values
          setCurrentLevel(endValue);
          setProgressWidth(endValue);
        }
      };
      
      requestAnimationFrame(animate);
    }
  }, [isInView, skill.level]);

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 40,
      scale: 0.95
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: [0.25, 0.1, 0.25, 1],
      }
    }
  };

  const numberVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.8,
    },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  const categoryVariants = {
    hidden: { 
      opacity: 0, 
      x: -20 
    },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: {
        duration: 0.5,
        delay: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div 
      ref={ref}
      className="skill-card"
      variants={itemVariants}
      whileHover={{ 
        y: -8,
        scale: 1.02,
        transition: { 
          duration: 0.4,
          ease: "easeOut"
        }
      }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="skill-header">
        <motion.h3 
          className="skill-name"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ 
            duration: 0.6,
            delay: 0.1 + (index * 0.05),
            ease: "easeOut"
          }}
          viewport={{ once: true }}
        >
          {skill.name}
        </motion.h3>
        
        <motion.span 
          className="skill-percentage"
          variants={numberVariants}
        >
          {currentLevel}%
        </motion.span>
      </div>
      
      <div className="skill-bar">
        <motion.div 
          className="skill-progress"
          style={{ width: `${progressWidth}%` }}
          initial={{ width: 0 }}
          animate={{ width: `${progressWidth}%` }}
          transition={{ 
            duration: 0, // We control the animation via JS
          }}
        />
      </div>
      
      <motion.span 
        className="skill-category"
        variants={categoryVariants}
      >
        {skill.category}
      </motion.span>
    </motion.div>
  );
};

export default Skills;