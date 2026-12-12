import { useState } from "react";
import "./Contacts.css";

function Contact() {

const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
});

const [success, setSuccess] = useState(false);

function handleChange(event) {

    const { name, value } = event.target;

    setFormData((prevData) => ({
        ...prevData,
        [name]: value
    }));

    setSuccess(false);
}

function handleSubmit(event) {

    event.preventDefault();

    setSuccess(true);

    setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
    });
}

return (
    <div className="contact-page">

        <section className="contact-hero">

            <span>LET'S CONNECT</span>

            <h1>Contact Us</h1>

            <div className="contact-line"></div>

            <p>We would love to hear from you!</p>

        </section>

        <section className="contact-container">

            <div className="contact-info">

                <span>GET IN TOUCH</span>

                <h2>Let's Talk Beauty</h2>

                <p>
                    Have a question about our collection?
                    Need help choosing a product?
                    We are here to help.
                </p>

                <div className="contact-info-card">

                    <div className="contact-icon">✉</div>

                    <div>
                        <h3>Customer Support</h3>
                        <p>Use our contact form</p>
                    </div>

                </div>

                <div className="contact-info-card">

                    <div className="contact-icon">♡</div>

                    <div>
                        <h3>Beauty Advice</h3>
                        <p>Discover your favorite products</p>
                    </div>

                </div>

                <div className="contact-info-card">

                    <div className="contact-icon">✧</div>

                    <div>
                        <h3>Product Questions</h3>
                        <p>Explore our beauty collection</p>
                    </div>

                </div>

            </div>

            <form
                className="contact-form"
                onSubmit={handleSubmit}
            >

                <h2>Send Us a Message</h2>

                <label htmlFor="contact-name">
                    Full Name
                </label>

                <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    minLength={2}
                />

                <label htmlFor="contact-email">
                    Email Address
                </label>

                <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <label htmlFor="contact-subject">
                    Subject
                </label>

                <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    placeholder="How can we help?"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                />

                <label htmlFor="contact-message">
                    Message
                </label>

                <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Write your message..."
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    minLength={5}
                    />

                <button
                    type="submit"
                    className="contact-submit"
                >
                    SEND MESSAGE →
                </button>

                {success && (
                    <p
                        className="contact-success"
                        role="status"
                    >
                        ✓ Thank you! Your demo form
                        was submitted successfully.
                    </p>
                )}

                <p className="contact-demo">
                    Demo form — no message is actually sent.
                </p>

            </form>

        </section>

        <section className="contact-banner">

            <h2>Beauty Begins With You</h2>

            <p>
                Creativity. Confidence. Self-expression.
            </p>

        </section>

    </div>
);
}

export default Contact;