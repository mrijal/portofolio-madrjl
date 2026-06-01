"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import RevealText from "@/components/RevealText";
import InteractiveBackground from "@/components/InteractiveBackground";
import styles from "./page.module.css";

export default function Contact() {
  const heroRef = useRef(null);
  
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const heroScale = useTransform(heroProgress, [0, 1], [1, 0.9]);
  const heroOpacity = useTransform(heroProgress, [0, 0.8], [1, 0]);

  return (
    <main className={styles.main}>
      {/* Jumbotron Hero */}
      <section ref={heroRef} className={styles.heroWrapper}>
        <InteractiveBackground variant="contact" />
        <motion.div 
          className={`${styles.hero} blend-text`}
          style={{ scale: heroScale, opacity: heroOpacity }}
        >
          <div className="container">
            <h1 className={styles.heroTitle}>
              <RevealText delay={0.2}>Say</RevealText><br/>
              <RevealText delay={0.3}>Hello.</RevealText>
            </h1>
          </div>
        </motion.div>
      </section>

      <div className={styles.contentLayer}>
        <section className={styles.contactSection}>
          <div className="container">
            <div className={styles.grid}>
              <div className={styles.info}>
                <h2 className={styles.heading}>Get in Touch</h2>
                <p className={styles.desc}>
                  I'm currently open for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                </p>
                
                <div className={styles.contactMethods}>
                  <div className={styles.method}>
                    <span>Email</span>
                    <a href="mailto:hello@madrjl.com">hello@madrjl.com</a>
                  </div>
                  <div className={styles.method}>
                    <span>Social</span>
                    <a href="#">Twitter</a>
                    <a href="#">LinkedIn</a>
                    <a href="#">GitHub</a>
                  </div>
                </div>
              </div>
              
              <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
                <div className={styles.inputGroup}>
                  <label>Name</label>
                  <input type="text" placeholder="John Doe" />
                </div>
                <div className={styles.inputGroup}>
                  <label>Email</label>
                  <input type="email" placeholder="john@example.com" />
                </div>
                <div className={styles.inputGroup}>
                  <label>Message</label>
                  <textarea placeholder="Tell me about your project..." rows={6}></textarea>
                </div>
                <button type="submit" className={styles.submitBtn}>
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
