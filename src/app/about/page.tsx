"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MoveRight } from "lucide-react";
import RevealText from "@/components/RevealText";
import RevealParagraph from "@/components/RevealParagraph";
import TransitionLink from "@/components/TransitionLink";
import InteractiveBackground from "@/components/InteractiveBackground";
import styles from "./page.module.css";

export default function About() {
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
        <InteractiveBackground variant="about" />
        <motion.div 
          className={`${styles.hero} blend-text`}
          style={{ scale: heroScale, opacity: heroOpacity }}
        >
          <div className="container">
            <h1 className={styles.heroTitle}>
              <RevealText delay={0.2}>Beyond</RevealText><br/>
              <RevealText delay={0.3}>The Code.</RevealText>
            </h1>
            <p className={styles.heroSubtitle}>
              <RevealText delay={0.4}>Who I am, what I do, and why I do it.</RevealText>
            </p>
          </div>
        </motion.div>
      </section>

      <div className={styles.contentLayer}>
        {/* Story Section 1: The Origin */}
        <section className={styles.storySection}>
          <div className="container">
            <div className={styles.storyBlock}>
              <h2 className={styles.sectionLabel}>The Origin</h2>
              <p className={styles.giantText}>
                It started with a curiosity for how things work.
              </p>
              <div className={styles.normalTextWrapper}>
                <p className={styles.normalText}>
                  <RevealParagraph text="I'm Madrjl, a fullstack developer with a passion for creating digital experiences that leave a lasting impression. What began as tinkering with basic HTML has evolved into an obsession with crafting complex, high-performance web applications." />
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Story Section 2: The Philosophy */}
        <section className={`${styles.storySection} ${styles.darkSection}`}>
          <div className="container">
            <div className={styles.storyBlock}>
              <h2 className={styles.sectionLabel}>The Philosophy</h2>
              <p className={styles.giantText}>
                Code is poetry. Design is communication.
              </p>
              <div className={styles.normalTextWrapper}>
                <p className={styles.normalText}>
                  <RevealParagraph text="I believe that a great product is born at the intersection of robust engineering and beautiful design. I don't just write code; I design systems. Every architectural decision is made with the end-user in mind, ensuring a seamless, lightning-fast experience." />
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Story Section 3: The Stack */}
        <section className={styles.storySection}>
          <div className="container">
            <div className={styles.storyBlock}>
              <h2 className={styles.sectionLabel}>The Stack</h2>
              <p className={styles.giantText}>
                Modern tools for modern problems.
              </p>
              <div className={styles.skillsGrid}>
                <div className={styles.skillCategory}>
                  <h3>Frontend</h3>
                  <ul>
                    <li>React & Next.js</li>
                    <li>TypeScript</li>
                    <li>Framer Motion</li>
                    <li>Three.js / WebGL</li>
                  </ul>
                </div>
                <div className={styles.skillCategory}>
                  <h3>Backend</h3>
                  <ul>
                    <li>Node.js</li>
                    <li>PostgreSQL</li>
                    <li>Redis</li>
                    <li>GraphQL</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Story Section 4: CTA */}
        <section className={styles.ctaSection}>
          <div className="container">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
              className={styles.ctaContent}
            >
              <h2><RevealText>Let's work</RevealText><br/><RevealText>together.</RevealText></h2>
              <TransitionLink href="/contact" label="Contact" className={styles.giantLink}>
                Move forward to contact <MoveRight size={32} />
              </TransitionLink>
            </motion.div>
          </div>
        </section>
      </div>
    </main>
  );
}
