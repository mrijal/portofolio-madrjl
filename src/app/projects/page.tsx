"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import TransitionLink from "@/components/TransitionLink";
import styles from "./page.module.css";
import RevealText from "@/components/RevealText";
import { useLenis } from "lenis/react";
import Snap from "lenis/snap";
import InteractiveBackground from "@/components/InteractiveBackground";

const PROJECTS = [
  {
    slug: "fintech-dashboard",
    title: "Fintech Analytics",
    category: "Web Application",
    desc: "A highly interactive dashboard designed for visualizing complex financial data in real-time.",
    challenge: "Handling massive real-time data streams without dropping frames or lagging the UI.",
    solution: "Implemented WebGL for data rendering and WebSockets with intelligent debouncing and aggressive caching strategies.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800&auto=format&fit=crop"
    ],
    keys: {
      Role: "Lead Developer",
      Stack: "Next.js, Tailwind",
      Year: "2026"
    }
  },
  {
    slug: "ecommerce-platform",
    title: "Modern E-Commerce",
    category: "E-Commerce",
    desc: "A seamless, high-conversion shopping experience built with performance in mind.",
    challenge: "Creating a checkout flow that reduces cart abandonment while supporting complex product variants.",
    solution: "Designed a multi-step optimistic UI checkout process, reducing perceived latency to zero.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1627384113743-6bd5a479fffd?q=80&w=800&auto=format&fit=crop"
    ],
    keys: {
      Role: "Fullstack",
      Stack: "React, Node.js",
      Year: "2025"
    }
  },
  {
    slug: "saas-landing",
    title: "SaaS Landing",
    category: "Marketing Website",
    desc: "An engaging, conversion-focused landing page for a growing B2B SaaS startup.",
    challenge: "Distilling complex B2B features into an engaging, skimmable narrative.",
    solution: "Utilized scroll-triggered micro-interactions to guide the user's eye and explain features visually.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=800&auto=format&fit=crop"
    ],
    keys: {
      Role: "Frontend Dev",
      Stack: "Framer Motion",
      Year: "2024"
    }
  }
];

function ProjectStoryTrack({ project, index }: { project: any, index: number }) {
  const containerRef = useRef(null);

  // Track is 300vh tall (for 3 slides)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Translate 200vw left over the 300vh scroll
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-66.666666%"]);

  // The hero image performs a Z-axis jump but stays pinned to the same screen coordinate
  // 0: Slide 1 (Static on right, x: 50vw, y: 15vh)
  // 0.16: Flight apex (Lifting off the screen, zooming in, coordinate stays the same)
  // 0.333: Landed in Slide 2 (Shrinks, coordinate stays the same)
  // 0.666: Slide 3 (Exits)
  const heroX = useTransform(scrollYProgress,
    [0, 0.16, 0.333, 0.666, 1],
    ["50vw", "30vw", "30vw", "-20vw", "-100vw"]
  );
  const heroY = useTransform(scrollYProgress,
    [0, 0.16, 0.333, 0.666],
    ["15vh", "15vh", "15vh", "30vh"]
  );
  const heroScale = useTransform(scrollYProgress,
    [0, 0.16, 0.333, 0.666],
    [1, 1.1, 1, 0.3]
  );
  const heroRotate = useTransform(scrollYProgress,
    [0, 0.16, 0.333, 0.666],
    [0, 10, -5, -20]
  );
  const heroOpacity = useTransform(scrollYProgress, [0, 0.333, 0.666], [1, 1, 0]);

  return (
    <div ref={containerRef} className={styles.projectTrackWrapper}>
      {/* Invisible snap points for vertical snapping to drive horizontal slides */}
      <div className={styles.snapPointsContainer}>
        <div className={`js-snap-point ${styles.snapPoint}`}></div>
        <div className={`js-snap-point ${styles.snapPoint}`}></div>
        <div className={`js-snap-point ${styles.snapPoint}`}></div>
      </div>

      <div className={styles.stickyContainer}>
        <motion.div className={styles.flexContainer} style={{ x }}>

          {/* Slide 1: Intro */}
          <div className={styles.projectSlide}>
            <div className={styles.slideLeft}>
              <div className={styles.projectIndex}>0{index + 1}</div>
              <h2><RevealText>{project.title}</RevealText></h2>
              <p className={styles.category}>{project.category}</p>
              <p className={styles.description}>{project.desc}</p>
            </div>
            {/* The right side is left empty because the image is absolute and floating */}
            <div className={styles.slideRight}></div>
          </div>

          {/* Slide 2: The Challenge */}
          <div className={`${styles.projectSlide} ${styles.darkSlide}`}>
            {/* Left side empty for the floating image */}
            <div className={styles.slideLeft}></div>

            <div className={styles.slideRight}>
              <h3 className={styles.deepDiveTitle}><RevealText>The Challenge</RevealText></h3>
              <motion.p 
                className={styles.deepDiveTextLarge}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 1, 0.5, 1] }}
              >
                {project.challenge}
              </motion.p>

              <div className={styles.keysGrid}>
                {Object.entries(project.keys).map(([key, value], i) => (
                  <motion.div 
                    key={key} 
                    className={styles.keyItem}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 0.5, delay: 0.5 + (i * 0.1), ease: [0.25, 1, 0.5, 1] }}
                  >
                    <span className={styles.keyLabel}>{key}</span>
                    <span className={styles.keyValue}>{value as string}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Slide 3: The Solution & Gallery */}
          <div className={`${styles.projectSlide} ${styles.darkSlide}`}>
            <div className={styles.slideLeft}>
              <h3 className={styles.deepDiveTitle}><RevealText>The Solution</RevealText></h3>
              <motion.p 
                className={styles.deepDiveText}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 1, 0.5, 1] }}
              >
                {project.solution}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.8, delay: 0.5, ease: [0.25, 1, 0.5, 1] }}
              >
                <TransitionLink href={`/projects/${project.slug}`} label="Case Study" className={styles.exploreBtn} style={{ marginTop: '3rem' }}>
                  Explore Full Project
                </TransitionLink>
              </motion.div>
            </div>
            <div className={styles.slideRightGrid}>
              {project.gallery.map((img: string, i: number) => (
                <motion.img 
                  key={i} 
                  src={img} 
                  alt={`Gallery ${i}`} 
                  className={styles.galleryImg} 
                  initial={{ opacity: 0, scale: 0.8, y: 50 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.8, delay: i * 0.2 + 0.5, ease: [0.25, 1, 0.5, 1] }}
                />
              ))}
            </div>
          </div>

        </motion.div>

        {/* Dynamic Hero Parallax Image */}
        <motion.img
          src={project.image}
          alt={project.title}
          className={styles.heroImgAbsolute}
          style={{
            x: heroX,
            y: heroY,
            scale: heroScale,
            rotate: heroRotate,
            opacity: heroOpacity,
          }}
        />
      </div>
    </div>
  );
}

export default function Projects() {
  const heroRef = useRef(null);
  const lenis = useLenis();

  // Initialize a single global Lenis Snap instance
  useEffect(() => {
    if (!lenis) return;

    const snap = new Snap(lenis, {
      type: 'mandatory',
      lerp: 0.1,
    });

    // Find all rendered snap points and register them
    const elements = Array.from(document.querySelectorAll('.js-snap-point')) as HTMLElement[];
    if (elements.length > 0) {
      snap.addElements(elements, { align: 'start' });
    }

    // Observer to disable snapping when reaching the footer OR the hero section
    // This prevents the page from forcibly snapping back into the projects from the edges
    let isFooterVisible = false;
    let isHeroVisible = true; // Initially true because we start at the top

    const updateSnapState = () => {
      if (isFooterVisible || isHeroVisible) {
        snap.stop();
      } else {
        snap.start();
      }
    };

    const edgeObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.target.tagName.toLowerCase() === 'footer') {
          isFooterVisible = entry.isIntersecting;
        } else if (entry.target === heroRef.current) {
          isHeroVisible = entry.isIntersecting;
        }
      });
      updateSnapState();
    }, { threshold: 0 }); // Trigger as soon as 1 pixel enters/leaves the viewport

    const footerEl = document.querySelector('footer');
    if (footerEl) edgeObserver.observe(footerEl);
    if (heroRef.current) edgeObserver.observe(heroRef.current);

    return () => {
      edgeObserver.disconnect();
      snap.destroy();
    };
  }, [lenis]);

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
        <InteractiveBackground variant="projectsList" />
        <motion.div
          className={`${styles.introHeader} blend-text`}
          style={{ scale: heroScale, opacity: heroOpacity }}
        >
          <h1 className={styles.title}>
            <RevealText delay={0.2}>Selected</RevealText><br />
            <RevealText delay={0.3}>Works.</RevealText>
          </h1>
          <p className={styles.subtitle}>Scroll down to explore my latest creations.</p>
        </motion.div>
      </section>

      <div className={styles.projectsList}>
        {PROJECTS.map((project, idx) => (
          <ProjectStoryTrack key={project.slug} project={project} index={idx} />
        ))}
      </div>
    </main>
  );
}
