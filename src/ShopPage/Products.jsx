import React from "react";
import "./Products.css";

export default function Products({ products }) {

    return (

        <div className="products-grid">

            {
                products.length === 0 ? (
                    <div className="no-products">
                        <span>🔍</span>
                        <p>No products match the selected filters.</p>
                    </div>
                ) : (
                    products.map((item) => (

                        <div className="product-card" key={item.id}>

                            <div className="product-img-wrap">
                                <img src={item.image} alt={item.name} />
                                {!item.inStock && (
                                    <span className="stock-badge">Out of Stock</span>
                                )}
                            </div>

                            <span className="category">
                                {item.category}
                            </span>

                            <h3>{item.name}</h3>

                            <p>₹{item.price}</p>

                            <button disabled={!item.inStock}>
                                {item.inStock ? "Add To Cart" : "Unavailable"}
                            </button>
                            <button>View Product</button>

                        </div>

                    ))
                )
            }

        </div>

    )

}
