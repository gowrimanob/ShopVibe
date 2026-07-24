import React from "react";
import "./Customize.css";

import ProductCustomizer from "../ProductSection/ProductCustomizer";
import customizeCatalog from "./customizeCatalog";

import VideoSection from "../VideoSection/VideoSection";
import Process from "../ProcessSection/Process";
import WhySection from "../WhySection/WhySection";
import Review from "../ReviewSection/Review";
import FAQ from "../FAQSection/FAQ";
import CTA from "../CTASection/CTA";
import Footer from "../FooterSection/Footer";

const Customize = () => {
  return (
    <>
      {/* New Sections */}
      <VideoSection />

      <Process />

      {customizeCatalog.map((product) => (
        <ProductCustomizer
          key={product.slug}
          slug={product.slug}
          title={product.title}
          subtitle={product.subtitle}
          image={product.image}
          basePrice={product.basePrice}
          reverse={product.reverse}
        />
      ))}

      <WhySection />

      <Review />

      <FAQ />

      <CTA />

      <Footer />
    </>
  );
};

export default Customize;
