"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface Props {
  variant?: "hero" | "cta" | "about" | "contact" | "projectsList" | "projectDetail";
}

export default function InteractiveBackground({ variant = "hero" }: Props) {
  const containerRef = useRef(null);
  
  // For hero, animate as you scroll past it.
  // For CTA, animate as soon as it enters from the bottom of the screen.
  const offset = variant === "hero" 
    ? ["start start", "end start"] as any 
    : ["start end", "end start"] as any;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset
  });

  if (variant === "cta") {
    const y1 = useTransform(scrollYProgress, [0, 1], ["30%", "-60%"]);
    const scale1 = useTransform(scrollYProgress, [0, 1], [0.8, 1.5]);
    
    return (
      <div 
        ref={containerRef}
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 0, pointerEvents: "none", overflow: "hidden" }}
      >
        <motion.div style={{ position: "absolute", bottom: "-10%", left: "15%", y: y1, scale: scale1 }}>
          <motion.div
            style={{ width: "60vw", height: "50vw", maxWidth: "1000px", maxHeight: "800px", backgroundColor: "#111111" }}
            animate={{ 
              borderRadius: ["40% 60% 70% 30%", "30% 70% 40% 60%", "60% 40% 30% 70%", "40% 60% 70% 30%"], 
              rotate: [0, -90, -180, -360] 
            }}
            transition={{ duration: 25, ease: "linear", repeat: Infinity }}
          />
        </motion.div>
      </div>
    );
  }

  if (variant === "about") {
    const scale1 = useTransform(scrollYProgress, [0, 1], [1, 1.5]);
    
    return (
      <div 
        ref={containerRef}
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 0, pointerEvents: "none", overflow: "hidden" }}
      >
        <motion.div style={{ position: "absolute", top: "-10%", right: "-10%", scale: scale1 }}>
          <motion.div
            style={{ width: "50vw", height: "50vw", maxWidth: "800px", maxHeight: "800px", backgroundColor: "#111111", borderRadius: "50%" }}
            animate={{ scale: [1, 1.1, 1], x: [0, -50, 0], y: [0, 50, 0] }}
            transition={{ duration: 15, ease: "easeInOut", repeat: Infinity }}
          />
        </motion.div>
        <motion.div style={{ position: "absolute", bottom: "-20%", left: "-10%", scale: scale1 }}>
          <motion.div
            style={{ width: "40vw", height: "40vw", maxWidth: "600px", maxHeight: "600px", backgroundColor: "#222222", borderRadius: "50%" }}
            animate={{ scale: [1, 1.2, 1], x: [0, 50, 0], y: [0, -50, 0] }}
            transition={{ duration: 20, ease: "easeInOut", repeat: Infinity }}
          />
        </motion.div>
      </div>
    );
  }

  if (variant === "contact") {
    const scale1 = useTransform(scrollYProgress, [0, 1], [1, 0.8]);
    const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);
    
    return (
      <div 
        ref={containerRef}
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 0, pointerEvents: "none", overflow: "hidden", display: "flex", justifyContent: "center", alignItems: "center" }}
      >
        <motion.div style={{ y: y1, scale: scale1 }}>
          <motion.div
            style={{ width: "70vw", height: "70vw", maxWidth: "1000px", maxHeight: "1000px", backgroundColor: "#111111", borderRadius: "40% 60% 70% 30%" }}
            animate={{ 
              scale: [1, 1.2, 1], 
              rotate: [0, 90, 180, 360],
              borderRadius: ["40% 60% 70% 30%", "60% 40% 30% 70%", "30% 70% 40% 60%", "40% 60% 70% 30%"]
            }}
            transition={{ duration: 20, ease: "linear", repeat: Infinity }}
          />
        </motion.div>
      </div>
    );
  }

  if (variant === "projectsList") {
    const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);
    
    return (
      <div 
        ref={containerRef}
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 0, pointerEvents: "none", overflow: "hidden" }}
      >
        <motion.div style={{ position: "absolute", top: "10%", left: "10%", y: y1 }}>
          <motion.div
            style={{ width: "40vw", height: "40vw", maxWidth: "600px", maxHeight: "600px", backgroundColor: "#111111", borderRadius: "100px" }}
            animate={{ 
              rotate: [0, 45, 90, 180, 360],
              borderRadius: ["10%", "30%", "50%", "30%", "10%"],
              x: [0, 100, 0]
            }}
            transition={{ duration: 25, ease: "linear", repeat: Infinity }}
          />
        </motion.div>
      </div>
    );
  }

  if (variant === "projectDetail") {
    const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"]);
    
    return (
      <div 
        ref={containerRef}
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 0, pointerEvents: "none", overflow: "hidden" }}
      >
        <motion.div style={{ position: "absolute", top: "30%", left: "-10%", y: y1, width: "120%", height: "100%" }}>
          <motion.div
            style={{ width: "100%", height: "80vh", backgroundColor: "#111111", transformOrigin: "center center", rotate: -15 }}
            animate={{ y: [0, 50, 0], rotate: [-15, -10, -15] }}
            transition={{ duration: 15, ease: "easeInOut", repeat: Infinity }}
          />
        </motion.div>
      </div>
    );
  }

  // Hero Variant Logic

  // Scroll-based transforms (drastic/fast movements when scrolling)
  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"]);
  const rotate1 = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const scale1 = useTransform(scrollYProgress, [0, 1], [1, 2]);

  const x2 = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["0%", "150%"]);
  const rotate2 = useTransform(scrollYProgress, [0, 1], [0, -180]);

  return (
    <div 
      ref={containerRef}
      style={{ 
        position: "absolute", 
        top: 0, 
        left: 0, 
        width: "100%", 
        height: "100%", 
        zIndex: 0, 
        pointerEvents: "none",
        overflow: "hidden"
      }}
    >
      {/* Abstract Shape 1 Wrapper (Reacts to Scroll) */}
      <motion.div
        style={{
          position: "absolute",
          top: "10%",
          right: "15%",
          y: y1,
          rotate: rotate1,
          scale: scale1,
        }}
      >
        {/* Abstract Shape 1 Inner (Continuous Floating) */}
        <motion.div
          style={{
            width: "40vw",
            height: "40vw",
            maxWidth: "600px",
            maxHeight: "600px",
            backgroundColor: "#111111", // Dark color for difference masking
          }}
          animate={{
            x: [0, 80, -40, 0],
            y: [0, -60, 50, 0],
            rotate: [0, 90, 180, 360],
            borderRadius: ["40% 60% 70% 30%", "30% 70% 40% 60%", "60% 40% 30% 70%", "40% 60% 70% 30%"]
          }}
          transition={{
            duration: 18,
            ease: "linear",
            repeat: Infinity,
          }}
        />
      </motion.div>
      
      {/* Abstract Shape 2 Wrapper (Reacts to Scroll) */}
      <motion.div
        style={{
          position: "absolute",
          bottom: "10%",
          left: "20%",
          x: x2,
          y: y2,
          rotate: rotate2,
        }}
      >
        {/* Abstract Shape 2 Inner (Continuous Floating) */}
        <motion.div
          style={{
            width: "30vw",
            height: "15vw",
            maxWidth: "450px",
            maxHeight: "225px",
            backgroundColor: "#222222",
            borderRadius: "1000px",
          }}
          animate={{
            x: [0, -50, 30, 0],
            y: [0, 40, -30, 0],
          }}
          transition={{
            duration: 12,
            ease: "easeInOut",
            repeat: Infinity,
          }}
        />
      </motion.div>
    </div>
  );
}
