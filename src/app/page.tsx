"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MoveRight } from "lucide-react";
import styles from "./page.module.css";
import RevealText from "@/components/RevealText";
import RevealParagraph from "@/components/RevealParagraph";
import TransitionLink from "@/components/TransitionLink";
import InteractiveBackground from "@/components/InteractiveBackground";
import TypeAnimation from "@/components/TypeAnimation";

const DUMMY_PROJECTS = [
  {
    slug: "fintech-dashboard",
    title: "Fintech Analytics",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    desc: "A highly interactive dashboard designed for visualizing complex financial data in real-time."
  },
  {
    slug: "ecommerce-platform",
    title: "Modern E-Commerce",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
    tags: ["React", "Stripe", "Node.js"],
    desc: "A seamless, high-conversion shopping experience built with performance in mind."
  }
];

// Reusable Project Section for Home
function HomeProjectSection({ project, index }: { project: any, index: number }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section ref={ref} className={styles.projectSection}>
      <motion.div style={{ scale, opacity }} className={styles.projectContent}>
        <div className={styles.imageWrapper}>
          <motion.img style={{ y }} src={project.image} alt={project.title} />
        </div>
        <div className={styles.projectInfo}>
          <div className={styles.projectIndex}>0{index + 1}</div>
          <h2><RevealText>{project.title}</RevealText></h2>
          <p>{project.desc}</p>
          <div className={styles.projectTags}>
            {project.tags.map((tag: string) => <span key={tag}>{tag}</span>)}
          </div>
          <TransitionLink href={`/projects/${project.slug}`} label="Case Study" className={styles.exploreBtn}>
            Explore Case Study
          </TransitionLink>
        </div>
      </motion.div>
    </section>
  );
}

export default function Home() {
  const heroRef = useRef(null);
  
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const heroScale = useTransform(heroProgress, [0, 1], [1, 0.9]);
  const heroOpacity = useTransform(heroProgress, [0, 0.8], [1, 0]);

  return (
    <main className={styles.main}>
      {/* 1. Jumbotron */}
      <section ref={heroRef} className={styles.heroWrapper}>
        <InteractiveBackground variant="hero" />
        <motion.div 
          className={`${styles.hero} blend-text`}
          style={{ scale: heroScale, opacity: heroOpacity }}
        >
          <div className="container">
            <div className={styles.heroContainer}>
              <div className={styles.heroContent}>
                <h1 className={styles.heroTitle}>
                  <RevealText delay={0.2}>Elevating</RevealText><br/>
                  <RevealText delay={0.3}>Digital</RevealText><br/>
                  <RevealText delay={0.4}>Experiences.</RevealText>
                </h1>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 1.2 }}
                  className={styles.heroSubtitleWrapper}
                >
                  <p className={styles.heroSubtitle}>
                    I construct seamless, high-performance web applications that merge stunning aesthetics with deep functionality.
                  </p>
                  <TransitionLink href="/about" label="About" className={styles.exploreLink}>
                    My Story <ArrowRight size={18} />
                  </TransitionLink>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Content below has solid background and normal text styling */}
      <div className={styles.contentLayer}>
        {/* 2. Key About Me (The Story) */}
        <section className={styles.storySection}>
          <div className="container">
            <div className={styles.storyGrid}>
              <div className={styles.storyLeft}>
                <h2><RevealText>The Vision</RevealText></h2>
              </div>
              <div className={styles.storyRight}>
                <p className={styles.storyText}>
                  <RevealParagraph text="I believe the web should be an experience, not just a utility. As a fullstack developer, I bridge the gap between complex engineering and minimalist, intuitive design. Every line of code I write is aimed at creating fluid, performant, and memorable interactions." />
                </p>
                
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 }}
                  className={styles.techStack}
                >
                  <p className={styles.techLabel}>Core Stack</p>
                  <div className={styles.stackList}>
                    <span>React</span>
                    <span>Next.js</span>
                    <span>TypeScript</span>
                    <span>Node.js</span>
                    <span>Framer Motion</span>
                    <span>PostgreSQL</span>
                  </div>
                </motion.div>

                <TransitionLink href="/about" label="About" className={styles.aboutLinkBtn}>
                  Read my full story <ArrowRight size={18} />
                </TransitionLink>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Highlighted Projects (The Proof) */}
        <section className={styles.featuredSection}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}><RevealText>Selected Works</RevealText></h2>
              <TransitionLink href="/projects" label="Projects" className={styles.viewAll}>
                View all projects
              </TransitionLink>
            </div>
            
            <div className={styles.worksGrid}>
              {DUMMY_PROJECTS.map((project, idx) => (
                <HomeProjectSection key={project.slug} project={project} index={idx} />
              ))}
            </div>
          </div>
        </section>

        {/* 4. CTA to Contact (The Climax) */}
        <section className={styles.ctaSectionWrapper}>
          <InteractiveBackground variant="cta" />
          <div className={`${styles.ctaSection} blend-text`}>
            <div className="container">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
                className={styles.ctaContent}
              >
                <h2>
                  <TypeAnimation text="Let's build" delay={0.2} /><br/>
                  <TypeAnimation text="something." delay={0.8} />
                </h2>
                <TransitionLink href="/contact" label="Contact" className={styles.giantLink}>
                  Start a conversation <MoveRight size={32} />
                </TransitionLink>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
