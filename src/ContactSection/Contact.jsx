import React, { useRef } from "react";
import "./Contact.css";
import emailjs from "@emailjs/browser";
import Footer from "../FooterSection/Footer";
const Contact = () => {

  const form = useRef();

  const sendEmail = (e) => {

    e.preventDefault();

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          alert("Message Sent Successfully ❤️");
          form.current.reset();
        },
        (error) => {
          console.log(error);
          alert("Something went wrong.");
        }
      );
  };

  return (
<>
    <section className="contact-section" id="contact">

      <div className="contact-left">

        <span>GET IN TOUCH</span>

        <h2>

          We'd Love
          <br />

          To Hear From You

        </h2>

        <p>

          Have an idea for a personalized gift?
          Need help placing an order?
          Send us a message and our team will contact you shortly.

        </p>

        <div className="contact-info">

          <div>

            <h4>Email</h4>

            <p>support@wishbox.com</p>

          </div>

          <div>

            <h4>Phone</h4>

            <p>+91 98765 43210</p>

          </div>

          <div>

            <h4>Location</h4>

            <p>Tamil Nadu, India</p>

          </div>

        </div>

      </div>

      <div className="contact-right">

        <form ref={form} onSubmit={sendEmail}>

          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            required
          />

          <textarea
            name="message"
            rows="6"
            placeholder="Your Message"
            required
          />

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

      
      
    </section>
<Footer/>
</>
  );

};

export default Contact;