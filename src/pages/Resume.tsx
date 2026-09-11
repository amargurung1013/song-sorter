import { Avatar, BottomNav, CurvedTitle, Header } from "../components/site";

export default function Resume() {
  return (
    <main className="page resume-page">
      <Header />
      <section className="hero">
        <CurvedTitle>My Resume</CurvedTitle>
        <Avatar small />
        <p className="role">cloud &amp; devops engineer</p>
        <a className="command resume-download" href="/resume.pdf" download="Amar-Gurung-Resume.pdf">
          download resume
        </a>
      </section>
      <BottomNav />
    </main>
  );
}
