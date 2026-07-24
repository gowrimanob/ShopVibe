import React from "react";
import { useNavigate } from "react-router-dom";
import "./ProductCustomizer.css";

const ProductCustomizer = ({
  title,
  subtitle,
  image,
  reverse = false,
  slug,
  basePrice,
}) => {
  const navigate = useNavigate();

  const handleCustomizeClick = () => {
    if (slug) {
      navigate(`/customize-order/${slug}`);
    }
  };

  return (
    <section
      className={`product-customizer ${
        reverse ? "reverse" : ""
      }`}
    >
      <div className="customizer-image">

        <img
          src={image}
          alt={title}
        />

      </div>

      <div className="customizer-content">

        <span className="customizer-tag">
          PERSONALIZED GIFTS
        </span>

        <h2>{title}</h2>

        <p>{subtitle}</p>

        <ul>

          <li>✔ Premium Quality Materials</li>

          <li>✔ HD Customized Printing</li>

          <li>✔ Elegant Gift Packaging</li>

          <li>✔ Fast Delivery Across India</li>

        </ul>

        {basePrice && (
          <p className="customizer-price">
            Starting at <strong>₹{basePrice}</strong>
          </p>
        )}

        <button onClick={handleCustomizeClick}>
          Customize Now
        </button>

      </div>

    </section>
  );
};

export default ProductCustomizer;
