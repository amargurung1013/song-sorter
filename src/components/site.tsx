"use client";

import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

export function Avatar({ small = false }: { small?: boolean }) {
  return <div className={`avatar-wrap${small ? " small" : ""}`}>
    <img className="avatar first" src="/images/amar-avatar.png" alt="Amar Gurung illustration" />
    <img className="avatar second" src="/images/amar-avatar-hover.png" alt="Amar Gurung playful illustration" />
  </div>;
}

export function CurvedTitle({ children }: { children: string }) {
  return <div className="curve-title"><svg viewBox="0 0 280 150" role="img" aria-label={children}><path id="amar-name-curve" d="M 38,132 A 112,112 0 0,1 242,132" fill="transparent"/><text><textPath href="#amar-name-curve" startOffset="50%">{children}</textPath></text></svg></div>;
}

export function CloudIcon() { return <svg viewBox="0 0 64 46" fill="none" stroke="currentColor" strokeWidth="4" aria-hidden="true"><path d="M16 38h35a9 9 0 0 0 1-18 15 15 0 0 0-29-3A11 11 0 0 0 16 38Z"/></svg>; }
function StarIcon() { return <span style={{ fontSize: 29, lineHeight: 1 }}>☆</span>; }

export function CloudAnimation({ play }: { play: number }) { return <div className={`clouds ${play ? "play" : ""}`} key={play}><div className="cloud"><CloudIcon/></div><div className="cloud"><CloudIcon/></div><div className="cloud"><CloudIcon/></div></div>; }

export function Header() {
  const [play, setPlay] = useState(0);
  const [awsOpen, setAwsOpen] = useState(false);
  const [awsClosing, setAwsClosing] = useState(false);
  const openAws = () => { setPlay((n) => n + 1); setAwsClosing(false); setAwsOpen(true); };
  const closeAws = () => { setAwsClosing(true); window.setTimeout(() => setAwsOpen(false), 650); };
  return <><header className="top-nav"><Link to="/">home</Link><Link to="/about">about</Link><button className="cloud-button" aria-label="Open AWS reveal" onClick={openAws}><CloudIcon/></button><a href="/resume.pdf" download="Amar-Gurung-Resume.pdf">resume</a><Link to="/contact">contact</Link></header><CloudAnimation play={play}/>{awsOpen && <div className={`aws-overlay ${awsClosing ? "closing" : ""}`} role="dialog" aria-label="AWS reveal video" onClick={closeAws}><video className="aws-video" autoPlay playsInline onEnded={closeAws} onClick={(event) => event.stopPropagation()}><source src="/video/aws-logo-reveal.mp4" type="video/mp4"/></video></div>}</>;
}

const categories = [["devops", "devops"], ["cli", "cli"], ["cloud", "cloud"], ["dev", "dev"], ["blogs", "blogs"]];
export function BottomNav() { return <nav className="bottom-nav">{categories.map(([href, label]) => <Link key={href} to={`/${href}`}>{label}</Link>)}</nav>; }
export function Shell({ children }: { children: React.ReactNode }) { return <main className="page"><Header/>{children}<BottomNav/></main>; }

export const intro = "i like making computers talk to each other. i work with cloud infrastructure, automation, and devops, and i enjoy turning messy systems into things that actually work. i like building things from scratch, breaking them, fixing them, and figuring out what makes them tick.";
export const about = `who am i?\n\ni like making things work.\n\ni'm a cloud & devops engineer who gets way too interested in what happens underneath the things i use. give me a system and i'll probably start wondering how it's designed, where it's going to break, and how i could make it faster, simpler, or more reliable.\n\ni like infrastructure, automation, cloud architecture, deployment pipelines and anything that lets me take something from "this should work" to "holy shit, it's actually running."\n\ni'm very much an optimize-the-shit-out-of-it kind of person. if something can be automated, i'll automate it. if something can be made simpler, i'll try. if something breaks, well... now i have something interesting to figure out.\n\ni've worked across the stack, from frontend and backend development to cloud and infrastructure, which means i don't really see software as isolated pieces. i like understanding how everything connects — the code, the architecture, the infrastructure, the deployment, and especially the UX of it all.\n\ni love solving problems that make me stare at a screen for hours because there's gotta be a better way to do this.\n\ni want to build things. i want to solve things. i want to work with people who have ridiculous ideas and figure out how to make them real.\n\nand honestly, i think most things work out in the end. you just have to keep building, keep breaking things, keep learning, and keep trusting the process.\n\nso yeah, i'm here to make things work — preferably better than they did before. :3`;

export function PageHeading({ title, label }: { title: string; label: string }) { return <><h1 className="arc-title">{title}</h1><Avatar small/><p className="role">{label}</p></>; }
export function Socials() { return <div className="socials"><a className="social" href="https://www.linkedin.com/in/amar-gurung-469a4937b/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 8.5v10M6.5 5.5v.1M11 18.5v-6a3 3 0 0 1 6 0v6M11 12.5v6M17 18.5v-6a3 3 0 0 0-6 0" /></svg></a><a className="social" href="mailto:amargurung1013@gmail.com" aria-label="Email"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1" /><path d="m4 7 8 6 8-6" /></svg></a><a className="social" href="https://github.com/amargurung1013" target="_blank" rel="noreferrer" aria-label="GitHub"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4 .9-4-2-5-2m10 4v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.7 4.7 0 0 0-1.3-3.3A4.4 4.4 0 0 0 17.6 3S16.5 2.7 14 4.4a9.6 9.6 0 0 0-5 0C6.5 2.7 5.4 3 5.4 3a4.4 4.4 0 0 0-.1 3.7A4.7 4.7 0 0 0 4 10c0 4.6 2.7 5.7 5.5 6-.6.5-.6 1.1-.5 2V21" /></svg></a></div>; }
export function Skills() { const groups = [["development", "Python", "C", "C++", "JavaScript", "cURL", "React"], ["creatives", "figma", "davinci resolve", "canva", "framer", "photoshop"], ["cloud & devops", "git/github", "AWS", "cursor ai", "claude code", "antigravity", "hugging face", "langchain", "prompt engineering", "selenium", "github actions"]]; return <div className="skills">{groups.map(([name, ...items]) => <div className="skill-group" key={name}><h3>✦ {name}</h3><div className="chips">{items.map((item) => <span className="chip" key={item}>{item}</span>)}</div></div>)}</div>; }

export function Education() { return <section className="section"><h2 className="section-title">my education <span className="section-icon"><CloudIcon /></span></h2><div className="education-row"><div className="round-mark">SN</div><div><div className="row-title">sapthagiri nps university</div><div className="row-sub">btech in cse<br/>CGPA: 8.9</div></div><div className="row-date">sept 2024 – present</div></div></section>; }
