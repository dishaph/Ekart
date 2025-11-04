import React, { useContext, useState } from "react";
import { CartContext } from "../../Context/CartContext";
import "./CartPage.scss";
import Alert from "@mui/material/Alert";

const CartPage = () => {
  //destructuring cart context
  const {
    cart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalPrice,
  } = useContext(CartContext);

  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  const handleCheckout = () => {
    setCheckoutSuccess(true);
    setTimeout(() => {
      clearCart();
      setCheckoutSuccess(false);
    }, 2000);
  };

  if (cart.length === 0) {
    return (
      <div className="cart-page empty">
        <h2>Your cart is empty</h2>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2>My Cart</h2>

      <div className="cart-list">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.name} />
            <div className="cart-details">
              <h3>{item.name}</h3>
              <p>Brand: {item.brand}</p>
              <p>₹{item.price.toLocaleString()}</p>
              <div className="quantity-control">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)}> - </button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}> + </button>
              </div>
              <button className="remove-btn" onClick={() => removeFromCart(item.id)}> Remove </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h3>Total: ₹{totalPrice.toLocaleString()}</h3>
        <button className="checkout-btn" onClick={handleCheckout}>
          Checkout
        </button>
        {checkoutSuccess && (
            <Alert severity="success">Order placed successfully!</Alert>
        )}
      </div>
    </div>
  );
};

export default CartPage;