"use client";

import { useRef, use } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import RevealText from "@/components/RevealText";
import styles from "./page.module.css";
import TransitionLink from "@/components/TransitionLink";
import InteractiveBackground from "@/components/InteractiveBackground";

// Dummy content fetcher
const getProjectData = (slug: string) => ({
  title: slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
  category: "Web Application",
  year: "2024",
  role: "Fullstack Developer",
  heroImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
  overview: "We set out to completely rethink how users interact with financial data. By bridging the gap between raw numbers and human intuition, we built a platform that tells a compelling story and drives actionable insights at scale.",
  sections: [
    {
      id: "problem",
      layout: "split",
      title: "The Problem",
      desc: "Legacy systems were slowing down reporting, resulting in a poor user experience and data inconsistencies across the board. The client needed a robust, modern solution.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop"
    },
    {
      id: "solution",
      layout: "immersive",
      title: "The Solution",
      desc: "We engineered a real-time architecture from the ground up, utilizing a modern tech stack to ensure high concurrency and instant data visualization in a beautifully clean interface.",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: "impact",
      layout: "minimal",
      title: "The Impact",
      desc: "Reporting time decreased by 80%, user engagement tripled, and the platform scaled effortlessly to handle millions of data points per minute. A complete paradigm shift.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
    }
  ]
});

export default function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const project = getProjectData(resolvedParams.slug);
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
        <InteractiveBackground variant="projectDetail" />
        <motion.div 
          className={`${styles.hero} blend-text`}
          style={{ scale: heroScale, opacity: heroOpacity }}
        >
          <div className="container">
            <div className={styles.heroMeta}>
              <span>{project.category}</span>
              <span>{project.year}</span>
            </div>
            <h1 className={styles.heroTitle}>
              <RevealText delay={0.2}>{project.title}</RevealText>
            </h1>
            <p className={styles.heroRole}>Role: {project.role}</p>
          </div>
        </motion.div>
      </section>

      <div className={styles.contentLayer}>
        <section className={styles.mainImageSection}>
          <div className="container">
            <motion.div 
              className={styles.mainImage}
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            >
              <img src={project.heroImage} alt={project.title} />
            </motion.div>
          </div>
        </section>

        <section className={styles.projectOverview}>
          <div className="container">
            <h2 className={styles.overviewText}>
              <RevealText delay={0.2}>{project.overview}</RevealText>
            </h2>
          </div>
        </section>

        <section className={styles.storytelling}>
          {project.sections.map((section) => {
            if (section.layout === 'split') {
              return (
                <div key={section.id} className={`${styles.storySection} ${styles.layoutSplit}`}>
                  <div className={`container ${styles.splitGrid}`}>
                    <div className={styles.textContent}>
                      <h2 className={styles.sectionTitle}><RevealText>{section.title}</RevealText></h2>
                      <motion.p 
                        className={styles.sectionDesc}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
                      >
                        {section.desc}
                      </motion.p>
                    </div>
                    <div className={styles.imageContent}>
                      <motion.div 
                        className={styles.parallaxImage}
                        initial={{ opacity: 0, scale: 0.9, y: 50 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
                      >
                        <img src={section.image} alt={section.title} />
                      </motion.div>
                    </div>
                  </div>
                </div>
              );
            }

            if (section.layout === 'immersive') {
              return (
                <div key={section.id} className={`${styles.storySection} ${styles.layoutImmersive}`}>
                  <motion.div 
                    className={styles.immersiveImageContainer}
                    initial={{ scale: 0.95, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
                  >
                    <img src={section.image} alt={section.title} className={styles.immersiveImg} />
                    <div className={styles.immersiveOverlay}>
                      <div className="container">
                        <div className={styles.immersiveCard}>
                          <h2 className={styles.sectionTitle}><RevealText>{section.title}</RevealText></h2>
                          <motion.p 
                            className={styles.sectionDesc}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 1, 0.5, 1] }}
                          >
                            {section.desc}
                          </motion.p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            }

            if (section.layout === 'minimal') {
              return (
                <div key={section.id} className={`${styles.storySection} ${styles.layoutMinimal}`}>
                  <div className={`container ${styles.minimalGrid}`}>
                    <h2 className={styles.massiveTitle}><RevealText>{section.title}</RevealText></h2>
                    <div className={styles.minimalContent}>
                      <motion.div 
                        className={styles.minimalImage}
                        initial={{ opacity: 0, x: 50, rotate: 10 }}
                        whileInView={{ opacity: 1, x: 0, rotate: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
                      >
                        <img src={section.image} alt={section.title} />
                      </motion.div>
                      <motion.p 
                        className={styles.minimalDesc}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 1, 0.5, 1] }}
                      >
                        {section.desc}
                      </motion.p>
                    </div>
                  </div>
                </div>
              );
            }

            return null;
          })}
        </section>

        <section className={styles.nextProject}>
          <div className="container">
            <TransitionLink href="/projects" label="Projects" className={styles.backLink}>
              ← Back to all projects
            </TransitionLink>
          </div>
        </section>
      </div>
    </main>
  );
}
