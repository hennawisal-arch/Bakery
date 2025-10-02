import React, { useState } from "react";
import "./App.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  // ✅ Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ✅ Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all fields before submitting.");
      return;
    }

    console.log("Form Submitted:", formData); // Replace with backend API/email later
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" }); // Reset form
  };

  return (
    <section className="contact">
      <h2>📞 Contact Us</h2>
      <p>
        Have a question or special order? We’d love to hear from you.  
        Fill out the form below, and we’ll get back to you shortly.
      </p>

      {submitted && <p className="success-msg">✅ Thank you! Your message has been sent.</p>}

      <form onSubmit={handleSubmit} className="contact-form">
        <label>
          Name:
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
          />
        </label>

        <label>
          Email:
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
          />
        </label>

        <label>
          Message:
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Write your message..."
          ></textarea>
        </label>

        <button type="submit" className="cta-btn">Send</button>
      </form>

      <div className="contact-info">
        <p>📍 Address: 123 Bakery St, Sweet City, CA</p>
        <p>📧 Email: hello@deliciousbakery.com</p>
        <p>⏰ Hours: Mon–Sat: 8 AM – 8 PM | Sun: 9 AM – 5 PM</p>
      </div>
    </section>
  );
};

export default Contact;
