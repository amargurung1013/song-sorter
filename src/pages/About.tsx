import {
    Avatar,
    BottomNav,
    CurvedTitle,
    Header,
    about,
} from "../components/site";
export default function About() {
    return (
        <main className="page about-page">
            <Header />
            <section className="hero">
                <CurvedTitle>Who am i?</CurvedTitle>
                <Avatar small />
                <p className="role">about me</p>
                <div className="about-copy">{about}</div>
            </section>
            <BottomNav />
        </main>
    );
}
