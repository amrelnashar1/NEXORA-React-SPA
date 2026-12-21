
import { Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

function Home() {
const { visitorName, messageCount } = useAppContext();

return (
<main className="page home">
    <section className="hero">
    <span className="eyebrow">WELCOME TO NEXORA</span>

    <h1>
        Build Your Future
        <span> With Technology.</span>
    </h1>

    <p>
        We create modern digital experiences through innovative
        technology and creative solutions.
    </p>

    <Link to="/about" className="primary-btn">
        Discover More →
    </Link>
    </section>

    {visitorName && (
    <div className="welcome-card">
        <h3>Welcome back, {visitorName}!</h3>
        <p>Your message has been received successfully.</p>
        <p>Total messages submitted: {messageCount}</p>
    </div>
    )}

    <section className="features">
    <div className="feature-card">
        <span>01</span>
        <h3>Modern Design</h3>
        <p>Clean and attractive user interfaces.</p>
    </div>

    <div className="feature-card">
        <span>02</span>
        <h3>Fast Experience</h3>
        <p>Fast navigation without page reloads.</p>
    </div>

    <div className="feature-card">
        <span>03</span>
        <h3>Responsive</h3>
        <p>Designed for all screen sizes.</p>
    </div>
    </section>
</main>
);
}

export default Home;
