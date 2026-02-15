import React from "react";
import "./ProductCard.css";

const ProductCard = ({ name, price, inStock }) => {
  return (
    <div className="product-card">
      <div className="product-image"></div>
      <h2>{name}</h2>
      <p className="price">${price}</p>
      <span className={`stock ${inStock ? "in" : "out"}`}>
        {inStock ? "In Stock" : "Out of Stock"}
      </span>
    </div>
  );
};

export default ProductCard;
