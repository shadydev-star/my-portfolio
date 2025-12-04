export const fadeInUp = {
  hidden: { 
    opacity: 0, 
    y: 60,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }
  },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.8, 
      ease: [0.25, 0.1, 0.25, 1],
      bounce: 0.4
    }
  }
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3
    }
  }
};

export const slideInLeft = {
  hidden: { 
    opacity: 0, 
    x: -80,
    transition: { duration: 0.6 }
  },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { 
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1],
      bounce: 0.3
    }
  }
};

export const slideInRight = {
  hidden: { 
    opacity: 0, 
    x: 80,
    transition: { duration: 0.6 }
  },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { 
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1],
      bounce: 0.3
    }
  }
};

export const scaleUp = {
  hidden: { 
    opacity: 0, 
    scale: 0.8,
    transition: { duration: 0.6 }
  },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { 
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1]
    }
  }
};

export const bounceIn = {
  hidden: { 
    opacity: 0, 
    scale: 0.3,
    transition: { duration: 0.5 }
  },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { 
      duration: 0.8,
      type: "spring",
      stiffness: 100,
      damping: 10
    }
  }
};