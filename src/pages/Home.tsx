import { useEffect, useState } from "react";
import {
  Avatar,
  BottomNav,
  CloudIcon,
  CurvedTitle,
  Education,
  Header,
  Skills,
  intro,
} from "../components/site";

export default function Home() {
  const [slide, setSlide] = useState(0);
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    const timer = window.setInterval(
      () => setSlide((current) => (current + 1) % 2),
      4500,
    );
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => {
    const showCopyToast = (event: MouseEvent) => {
      if (!(event.target as HTMLElement).closest(".command-copy")) return;
      const toast = document.createElement("div");
      toast.className = "copy-toast";
      toast.textContent = "copied!!";
      document.body.appendChild(toast);
      requestAnimationFrame(() => toast.classList.add("visible"));
      window.setTimeout(() => {
        toast.classList.remove("visible");
        window.setTimeout(() => toast.remove(), 650);
      }, 2100);
    };
    document.addEventListener("click", showCopyToast);
    return () => document.removeEventListener("click", showCopyToast);
  }, []);
  return (
    <main className="page">
      <Header />
      <section className="hero">
        <CurvedTitle>Amar Gurung</CurvedTitle>
        <Avatar small />
        <p className="role">cloud &amp; devops engineer</p>
        <div className="command">
          <strong>$</strong> npx amar-gurung{" "}
          <button
            className="command-copy"
            aria-label="Copy command"
            onClick={() => navigator.clipboard?.writeText("npx amar-gurung")}
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="8" y="8" width="12" height="12" rx="2" />
              <path d="M4 16V5a2 2 0 0 1 2-2h11" />
            </svg>
          </button>
        </div>
        <p className="intro">{intro}</p>
      </section>
      <section className="section">
        <h2 className="section-title">
          highlights!!{" "}
          <span className="section-icon">
            <CloudIcon />
          </span>
        </h2>
        <p className="subtle" style={{ textAlign: "center" }}>
          some recommendations here
        </p>
        <div className="carousel">
          <button
            className="arrow"
            onClick={() => setSlide((current) => (current + 1) % 2)}
          >
            ‹
          </button>
          <div className="cards" key={slide}>
            <div className="highlight-card">
              {slide === 0 ? "projects coming soon" : "build something weird"}
            </div>
            <div className="highlight-card">
              {slide === 0 ? "placeholder project" : "ship it anyway"}
            </div>
          </div>
          <button
            className="arrow"
            onClick={() => setSlide((current) => (current + 1) % 2)}
          >
            ›
          </button>
        </div>
      </section>
      <section className="section">
        <h2 className="section-title">
          experience!!{" "}
          <span className="section-icon">
            <CloudIcon />
          </span>
        </h2>
        <div className="experience-row">
          <div className="round-mark tedx-mark">TEDx</div>
          <div>
            <div className="row-title">TEDxSNPSU</div>
            <div className="row-sub">design lead</div>
            <button
              className={`experience-toggle ${expanded ? "open" : ""}`}
              onClick={() => setExpanded(!expanded)}
            >
              <span>►</span> my work
            </button>
            <div className={`experience-details ${expanded ? "expanded" : ""}`}>
              <p>
                i worked on the visual design and branding for tedx, creating
                pretty much everything needed across the event, from posters,
                tickets, and banners to presentations and merchandise. i focused
                on keeping everything visually consistent while making sure each
                piece fit the tedx vibe and worked well both digitally and in
                print.
              </p>
            </div>
          </div>
          <div className="row-date">
            oct 2025 – dec 2025
            <br />
            bengaluru, india
          </div>
        </div>
      </section>
      <section className="section">
        <h2 className="section-title">
          skill stack!!{" "}
          <span className="section-icon">
            <CloudIcon />
          </span>
        </h2>
        <Skills />
      </section>
      <Education />
      <BottomNav />
    </main>
  );
}
