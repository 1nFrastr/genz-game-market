// Reusable animation variants for Framer Motion

export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: "easeOut" }
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.6 }
};

export const scaleIn = {
  initial: { scale: 0.8, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  transition: { duration: 0.4, ease: "easeOut" }
};

// Gen Z style: Bold, energetic animations
export const genZCardHover = {
  scale: 1.05,
  boxShadow: "0 0 30px rgba(255, 0, 110, 0.6)",
  transition: { duration: 0.3, ease: "easeOut" }
};

export const genZButtonHover = {
  scale: 1.05,
  boxShadow: "0 0 25px rgba(131, 56, 236, 0.8)",
  transition: { type: "spring", stiffness: 400, damping: 17 }
};

export const genZButtonTap = {
  scale: 0.95
};

// Floating animation for decorative elements
export const floating = {
  animate: {
    y: [0, -20, 0]
  },
  transition: {
    duration: 3,
    repeat: Infinity,
    ease: "easeInOut"
  }
};

// Stagger children animation
export const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

// Pulse glow effect for featured items
export const pulseGlow = {
  animate: {
    boxShadow: [
      "0 0 20px rgba(58, 134, 255, 0.5)",
      "0 0 40px rgba(58, 134, 255, 0.8)",
      "0 0 20px rgba(58, 134, 255, 0.5)"
    ]
  },
  transition: {
    duration: 2,
    repeat: Infinity
  }
};
