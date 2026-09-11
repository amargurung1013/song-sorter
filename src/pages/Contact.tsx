import {
    Avatar,
    BottomNav,
    CurvedTitle,
    Header,
    Socials,
} from "../components/site";
export default function Contact() {
    return (
        <main className="page contact-page">
            <Header />
            <section className="hero">
                <CurvedTitle>Wanna Contact?</CurvedTitle>
                <Avatar small />
                <p className="role">wanna be intouch wit' me?</p>
                <p className="contact-copy">
                    feel free to connect with me over your preferred ways and i
                    will get back to you :D
                </p>
                <Socials />
            </section>
            <BottomNav />
        </main>
    );
}
