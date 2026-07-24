import React from "react";
import "./AboutSection.css";

import aboutImage from "../assets/Images/community/about.png";

const AboutSection = () => {
  return (
    <section className="about-section">

      <div className="about-image">

        <img src={aboutImage} alt="WishBox Community" />

      </div>

      <div className="about-content">

        <span>OUR STORY</span>

        <h2>
          More Than Gifts,
          <br />
          We Create Emotions
        </h2>

        <p>
          WishBox was created with one simple vision — making every
          celebration memorable through personalized gifts crafted with
          love, creativity and premium quality.
        </p>

        <p>
          Whether it's birthdays, weddings, anniversaries or corporate
          events, every product carries a unique story that connects
          people forever.
        </p>

        <button>
          Explore Collection
        </button>

      </div>

    </section>
  );
};

export default AboutSection;