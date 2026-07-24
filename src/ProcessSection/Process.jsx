import React from "react";
import "./Process.css";

const steps = [
  {
    number: "01",
    title: "Choose Your Gift",
    desc: "Select from our premium collection of customizable products."
  },
  {
    number: "02",
    title: "Upload Photo / Text",
    desc: "Add names, quotes, logos or memorable pictures."
  },
  {
    number: "03",
    title: "Our Designers Create",
    desc: "We carefully craft every product with premium finishing."
  },
  {
    number: "04",
    title: "Fast Delivery",
    desc: "Your personalized gift reaches your loved ones safely."
  }
];

const Process = () => {
  return (
    <section className="process-section">

      <div className="process-heading">

        <span>HOW IT WORKS</span>

        <h2>Create Your Personalized Gift</h2>

        <p>
          Just four simple steps to create a memorable premium gift.
        </p>

      </div>

      <div className="process-container">

        {steps.map((step) => (

          <div className="process-card" key={step.number}>

            <div className="step-number">
              {step.number}
            </div>

            <h3>{step.title}</h3>

            <p>{step.desc}</p>

          </div>

        ))}

      </div>

    </section>
  );
};

export default Process;