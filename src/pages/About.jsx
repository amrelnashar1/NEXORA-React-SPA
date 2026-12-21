
import { useAppContext } from "../context/AppContext";

function About() {
const { visitorName, messageCount } = useAppContext();

return (
<main className="page content-page">
    <span className="eyebrow">WHO WE ARE</span>
    <h1>About NEXORA</h1>

    <p>
    NEXORA is a modern technology concept focused on creating
    simple, innovative, and user-friendly digital experiences.
    </p>

    <div className="info-grid">
    <div className="info-card">
        <h2>Our Mission</h2>
        <p>
        Making technology accessible through creative digital
        solutions.
        </p>
    </div>

    <div className="info-card">
        <h2>Our Vision</h2>
        <p>
        Building a smarter digital future with innovation.
        </p>
    </div>
    </div>

    <div className="welcome-card">
    <h3>Application State</h3>
    <p>
        {visitorName
        ? `Last message submitted by: ${visitorName}`
        : "No messages submitted yet."}
    </p>
    <p>Total messages: {messageCount}</p>
    </div>
</main>
);
}

export default About;
