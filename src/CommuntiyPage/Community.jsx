import React from "react";
import "./Community.css";

import CommunityHero from "../CommunityHero/CommunityHero";
import AboutSection from "../AboutSection/AboutSection";
import Contact from "../ContactSection/Contact";
// import Footer from "../FooterSection/Footer";
import Gallery from "../GallerySection/GallerySection";

const Community = () => {
  return (
    <div className="community-page">

      <CommunityHero />

      <AboutSection />

      <Gallery />

      <Contact />

      {/* <Footer /> */}

    </div>
  );
};

export default Community;