import { BottomNav, Header } from "../components/site";
export default function Category({ name }: { name: string }) {
    return (
        <main className="page">
            <Header />
            <section className="placeholder">
                <div>
                    <h1 className="section-title">{name.toLowerCase()}</h1>
                    <p>
                        <span>coming soon</span>
                        <br />
                        things are being built here.
                    </p>
                </div>
            </section>
            <BottomNav />
        </main>
    );
}
