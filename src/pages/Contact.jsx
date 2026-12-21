
import { useState } from "react";
import { useAppContext } from "../context/AppContext";

function Contact() {
const { submitMessage } = useAppContext();

const [formData, setFormData] = useState({
name: "",
email: "",
message: "",
});

const [success, setSuccess] = useState(false);

const handleChange = (e) => {
setFormData({
    ...formData,
    [e.target.name]: e.target.value,
});

setSuccess(false);
};

const handleSubmit = (e) => {
e.preventDefault();

submitMessage(formData.name.trim());
setSuccess(true);

setFormData({
    name: "",
    email: "",
    message: "",
});
};

return (
<main className="page content-page">
    <span className="eyebrow">GET IN TOUCH</span>
    <h1>Contact Us</h1>

    <p>Have a question? We'd love to hear from you.</p>

    <form className="contact-form" onSubmit={handleSubmit}>
    <label htmlFor="name">Your Name</label>
    <input
        id="name"
        name="name"
        type="text"
        placeholder="Enter your name"
        value={formData.name}
        onChange={handleChange}
        required
        minLength={2}
    />

    <label htmlFor="email">Email Address</label>
    <input
        id="email"
        name="email"
        type="email"
        placeholder="Enter your email"
        value={formData.email}
        onChange={handleChange}
        required
    />

    <label htmlFor="message">Your Message</label>
    <textarea
        id="message"
        name="message"
        placeholder="Write your message..."
        rows="5"
        value={formData.message}
        onChange={handleChange}
        required
        minLength={5}
    />

    <button type="submit" className="primary-btn">
        Send Message →
    </button>

    {success && (
        <p className="success-message" role="status">
        Your message was submitted successfully!
        </p>
    )}
    </form>
</main>
);
}

export default Contact;
