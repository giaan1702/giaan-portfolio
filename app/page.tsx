"use client";

import { useEffect, useState } from "react";
import { generateClient } from "aws-amplify/data";
import type { Schema } from "@/amplify/data/resource";
import { Amplify } from "aws-amplify";
import outputs from "@/amplify_outputs.json";
import "@aws-amplify/ui-react/styles.css";
import styles from "./page.module.css";

Amplify.configure(outputs);

const client = generateClient<Schema>();

const projects = [
  {
    number: "01",
    name: "PBL6 · E-commerce",
    category: "Commerce platform",
    description:
      "A team project bringing product inventory and marketing workflows together in one e-commerce experience.",
    tags: ["Inventory", "Marketing", "E-commerce"],
    color: "lavender",
  },
  {
    number: "02",
    name: "Gói Huế",
    category: "E-commerce simulation",
    description:
      "A concept storefront inspired by Huế’s local specialties, designed to demonstrate a clear product discovery flow.",
    tags: ["Product catalog", "Local culture", "Demo only"],
    color: "peach",
  },
  {
    number: "03",
    name: "ERPNext · Smart Helpdesk QA",
    category: "Quality assurance",
    description:
      "Exploring and validating helpdesk workflows in ERPNext, with a focus on predictable, helpful support experiences.",
    tags: ["ERPNext", "Helpdesk", "QA"],
    color: "mint",
  },
];

const catalogPreview = [
  { name: "Trà cung đình", detail: "Huế · trà thảo mộc", price: "180k" },
  { name: "Mè xửng", detail: "Huế · mè & đậu phộng", price: "95k" },
  { name: "Nón bài thơ", detail: "Huế · thủ công", price: "220k" },
];

export default function App() {
  const [todos, setTodos] = useState<Array<Schema["Todo"]["type"]>>([]);

  useEffect(() => {
    const subscription = client.models.Todo.observeQuery().subscribe({
      next: (data) => setTodos([...data.items]),
    });

    return () => subscription.unsubscribe();
  }, []);

  function createTodo() {
    const content = window.prompt("Add a note to the Amplify data demo");
    if (content?.trim()) {
      void client.models.Todo.create({ content: content.trim() });
    }
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <a className={styles.wordmark} href="#home" aria-label="Ân, home">
          <span className={styles.wordmarkMark}>Â</span>
          <span>giaan.dev</span>
        </a>
        <nav className={styles.nav} aria-label="Main navigation">
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a className={styles.navContact} href="#contact">
            Get in touch <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <section className={styles.hero} id="home">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>
            <span className={styles.statusDot} /> FULL-STACK DEVELOPER · HUẾ, VN
          </p>
          <h1>
            Hello, I’m
            <br />
            <span>Trương Lê Gia Ân.</span>
          </h1>
          <p className={styles.heroText}>
            I build thoughtful digital experiences, from the first line of code
            to the details that make a product feel right.
          </p>
          <div className={styles.heroActions}>
            <a className={styles.primaryButton} href="#projects">
              Explore my work <span aria-hidden="true">↓</span>
            </a>
            <a className={styles.textLink} href="mailto:giaan1592005@gmail.com">
              Let’s talk <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className={styles.heroMeta}>
            <span>Currently learning by building</span>
            <span className={styles.metaDivider} />
            <span>Web · Commerce · QA</span>
          </div>
        </div>

        <div className={styles.heroVisual} aria-label="Portfolio introduction">
          <div className={styles.visualTopline}>
            <span>MADE WITH CURIOSITY</span>
            <span>2025 — ∞</span>
          </div>
          <div className={styles.orbit}>
            <span className={styles.orbitRing} />
            <span className={styles.orbitRingInner} />
            <span className={styles.orbitCore}>Â</span>
            <span className={`${styles.orbitLabel} ${styles.orbitLabelTop}`}>
              design
            </span>
            <span className={`${styles.orbitLabel} ${styles.orbitLabelRight}`}>
              build
            </span>
            <span className={`${styles.orbitLabel} ${styles.orbitLabelBottom}`}>
              refine
            </span>
            <span className={`${styles.orbitLabel} ${styles.orbitLabelLeft}`}>
              learn
            </span>
          </div>
          <div className={styles.visualCaption}>
            <span>Small details,</span>
            <span>considered carefully.</span>
          </div>
          <span className={styles.visualSparkle} aria-hidden="true">
            ✳
          </span>
        </div>
      </section>

      <section className={styles.projectsSection} id="projects">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.sectionEyebrow}>SELECTED WORK · 2024—25</p>
            <h2>Things I’ve been building.</h2>
          </div>
          <p className={styles.sectionNote}>
            A mix of commerce, product thinking, and quality-focused work.
          </p>
        </div>

        <div className={styles.projectGrid}>
          {projects.map((project) => (
            <article
              className={`${styles.projectCard} ${styles[project.color]}`}
              key={project.number}
            >
              <div className={styles.projectArtwork}>
                <span className={styles.projectNumber}>{project.number}</span>
                {project.number === "01" && (
                  <div className={styles.inventoryArtwork} aria-hidden="true">
                    <span className={styles.artworkLabel}>STOCK OVERVIEW</span>
                    <span className={styles.stockBar}>
                      <i />
                    </span>
                    <span className={styles.stockBar}>
                      <i />
                    </span>
                    <span className={styles.stockBar}>
                      <i />
                    </span>
                    <span className={styles.artworkBadge}>Campaign ready ↗</span>
                  </div>
                )}
                {project.number === "02" && (
                  <div className={styles.shopArtwork} aria-hidden="true">
                    <span className={styles.shopSun} />
                    <span className={styles.shopBag}>G</span>
                    <span className={styles.shopDecoration}>✳</span>
                    <span className={styles.shopLabel}>GÓI HUẾ · DEMO</span>
                  </div>
                )}
                {project.number === "03" && (
                  <div className={styles.qaArtwork} aria-hidden="true">
                    <span className={styles.qaCheck}>✓</span>
                    <span className={styles.qaLine} />
                    <span className={styles.qaLine} />
                    <span className={styles.qaLine} />
                    <span className={styles.qaChip}>QA passed</span>
                  </div>
                )}
              </div>
              <div className={styles.projectInfo}>
                <div className={styles.projectTitleRow}>
                  <div>
                    <p className={styles.projectCategory}>{project.category}</p>
                    <h3>{project.name}</h3>
                  </div>
                  <span className={styles.projectArrow} aria-hidden="true">
                    ↗
                  </span>
                </div>
                <p className={styles.projectDescription}>
                  {project.description}
                </p>
                <div className={styles.tags}>
                  {project.tags.map((tag) => (
                    <span className={styles.tag} key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.shopSection} aria-labelledby="shop-heading">
        <div className={styles.shopIntro}>
          <p className={styles.sectionEyebrow}>A LITTLE INTERACTIVE CONCEPT</p>
          <h2 id="shop-heading">
            A taste of <em>Gói Huế.</em>
          </h2>
          <p>
            A sample catalog celebrating the flavors and craft of Huế. This is
            a visual simulation for the project—there is no checkout, ordering,
            or real transaction.
          </p>
          <span className={styles.demoNotice}>
            <span aria-hidden="true">✳</span> DEMO ONLY · NO REAL ORDERS
          </span>
        </div>
        <div className={styles.catalog}>
          <div className={styles.catalogHeader}>
            <span>THE HUẾ EDIT · SAMPLE CATALOG</span>
            <span>01 — 03</span>
          </div>
          {catalogPreview.map((item, index) => (
            <div className={styles.catalogItem} key={item.name}>
              <span className={styles.catalogIndex}>0{index + 1}</span>
              <span className={styles.catalogProduct}>
                <strong>{item.name}</strong>
                <small>{item.detail}</small>
              </span>
              <span className={styles.catalogPrice}>{item.price}</span>
            </div>
          ))}
          <p className={styles.catalogDisclaimer}>
            Illustrative sample prices · not available for purchase
          </p>
        </div>
      </section>

      <section className={styles.aboutSection} id="about">
        <div className={styles.aboutLabel}>
          <span className={styles.aboutStar} aria-hidden="true">
            ✳
          </span>
          <p className={styles.sectionEyebrow}>A BIT ABOUT ME</p>
        </div>
        <div className={styles.aboutCopy}>
          <h2>
            Curious by nature.
            <br />
            <span>Developer by practice.</span>
          </h2>
          <p>
            I’m Gia Ân, a full-stack developer who enjoys turning ideas into
            useful, well-crafted web experiences. I care about how things work
            behind the scenes just as much as how they feel to use.
          </p>
        </div>
      </section>

      <section className={styles.backendSection} aria-labelledby="backend-title">
        <div className={styles.backendCopy}>
          <p className={styles.sectionEyebrow}>POWERED BY AMPLIFY</p>
          <h2 id="backend-title">A tiny live data demo.</h2>
          <p>
            This note list uses the existing Amplify Data backend. Add a note to
            see the data subscription update live.
          </p>
        </div>
        <div className={styles.todoPanel}>
          <div className={styles.todoHeader}>
            <span className={styles.todoLive}>
              <span className={styles.statusDot} /> LIVE
            </span>
            <button className={styles.addNoteButton} onClick={createTodo}>
              + Add a note
            </button>
          </div>
          {todos.length > 0 ? (
            <ul className={styles.todoList}>
              {todos.map((todo) => (
                <li key={todo.id}>{todo.content}</li>
              ))}
            </ul>
          ) : (
            <p className={styles.emptyState}>
              No notes yet. Add one to try the live data connection.
            </p>
          )}
        </div>
      </section>

      <footer className={styles.footer} id="contact">
        <div className={styles.footerMain}>
          <p className={styles.sectionEyebrow}>HAVE A GOOD ONE IN MIND?</p>
          <h2>
            Let’s make
            <br />
            <span>something useful.</span>
          </h2>
          <a className={styles.footerEmail} href="mailto:giaan1592005@gmail.com">
            giaan1592005@gmail.com <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className={styles.footerBottom}>
          <span>© 2026 Trương Lê Gia Ân</span>
          <a
            href="https://github.com/giaan1702"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
