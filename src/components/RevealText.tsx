"use client";

import { motion } from "framer-motion";

export default function RevealText({ children, delay = 0, stagger = 0.04 }: { children: React.ReactNode, delay?: number, stagger?: number }) {
  if (typeof children !== 'string') {
    return (
      <span style={{ overflow: "hidden", display: "inline-block", verticalAlign: "bottom" }}>
        <motion.span
          style={{ display: "inline-block" }}
          initial={{ y: "100%" }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay, ease: [0.76, 0, 0.24, 1] }}
        >
          {children}
        </motion.span>
      </span>
    );
  }

  const words = children.split(" ");
  const elements: React.ReactNode[] = [];
  
  words.forEach((word, i) => {
    elements.push(
      <span key={i} style={{ overflow: "hidden", display: "inline-block", verticalAlign: "bottom" }}>
        <motion.span
          style={{ display: "inline-block" }}
          initial={{ y: "100%" }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: delay + (i * stagger), ease: [0.76, 0, 0.24, 1] }}
        >
          {word}
        </motion.span>
      </span>
    );
    if (i < words.length - 1) {
      elements.push(<span key={`s-${i}`}> </span>);
    }
  });

  return <>{elements}</>;
}
