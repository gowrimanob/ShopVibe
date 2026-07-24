import React from "react";
import "./GallerySection.css";

import img1 from "../assets/Images/community/gallery1.png";
import img2 from "../assets/Images/community/gallery2.png";
import img3 from "../assets/Images/community/gallery3.png";
import img4 from "../assets/Images/community/gallery4.png";
import img5 from "../assets/Images/community/gallery5.png";
import img6 from "../assets/Images/community/gallery6.png";

const Gallery = () => {

    const images = [
        img1, img2, img3, img4, img5, img6
    ];

    return (

        <section className="gallery-section">

            <div className="gallery-title">

                <span>MEMORIES</span>

                <h2>

                    Our Happy Community

                </h2>

                <p>

                    Every personalized gift creates another unforgettable story.

                </p>

            </div>

            <div className="gallery-grid">

                {

                    images.map((img, index) => (

                        <div className="gallery-card" key={index}>

                            <img src={img} alt="" />

                        </div>

                    ))

                }

            </div>

        </section>

    )

}

export default Gallery;