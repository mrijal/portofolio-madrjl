"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import styles from "./Transition.module.css";

type TransitionContextType = {
  navigate: (href: string, text: string) => void;
};

const TransitionContext = createContext<TransitionContextType | null>(null);

export const useTransition = () => {
  const ctx = useContext(TransitionContext);
  if (!ctx) throw new Error("useTransition must be used within TransitionProvider");
  return ctx;
};

export default function TransitionProvider({ children }: { children: ReactNode }) {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionText, setTransitionText] = useState("");
  const router = useRouter();

  const navigate = (href: string, text: string) => {
    setTransitionText(text);
    setIsTransitioning(true);
    
    // Zoom in takes ~0.8s, we wait for it to cover the screen
    setTimeout(() => {
      router.push(href);
      
      // Wait for router push and new page mount, then zoom out
      setTimeout(() => {
        setIsTransitioning(false);
      }, 600);
    }, 800);
  };

  return (
    <TransitionContext.Provider value={{ navigate }}>
      {children}
      
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            className={styles.overlay}
            initial={{ scale: 0, borderRadius: "100%" }}
            animate={{ scale: 1, borderRadius: "0%" }}
            exit={{ scale: 0, borderRadius: "100%", opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className={styles.overlayText}
            >
              {transitionText}
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>
    </TransitionContext.Provider>
  );
}
