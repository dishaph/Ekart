import React, { useContext } from "react";
import { CartContext } from "../../Context/CartContext";
import "./ProductCard.scss";

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);
  const { name, brand, category, price, stock, image, description } = product;
  const stockStatus = stock >= 1 ? "In Stock" : "Out of Stock";
  const stockClass = stock >= 1 ? "in-stock" : "out-of-stock";
  const isOutOfStock = stock < 1;

  console.log('Product '+ name + ' rendered');
  return (
    <div className="product-card">
      <img src={image} alt={name} className="product-image" />

      <div className="product-info">
        <h3 className="product-name">{name}</h3>
        <p className="brand">Brand: {brand}</p>
        <p className="category">Category: {category}</p>
        <p className={`stock-status ${stockClass}`}>{stockStatus}</p>
        <p className="desc">{description}</p>
        <h4 className="price">₹{price.toLocaleString()}</h4>

        <button className="add-btn" onClick={() => addToCart(product)} disabled={isOutOfStock}>
          {isOutOfStock ? "Unavailable" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
