
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateQuantity, removeItem } from "./CartSlice";

function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch();

  const cart = useSelector(
    (state) => state.cart?.items || []
  );


  const calculateTotalCost = (item) => {
    return item.quantity * Number(item.cost);
  };


  const calculateTotalAmount = () => {
    return cart.reduce(
      (total, item) => total + calculateTotalCost(item),
      0
    );
  };


  const handleIncrement = (item) => {
    dispatch(
      updateQuantity({
        name: item.name,
        quantity: item.quantity + 1
      })
    );
  };


  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(
        updateQuantity({
          name: item.name,
          quantity: item.quantity - 1
        })
      );
    } else {
      dispatch(removeItem(item.name));
    }
  };


  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };


  const handleCheckoutShopping = () => {
    alert("Functionality to be added for future reference");
  };

  return (
    <div className="cart-container">
      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty!</p>
      ) : (
        <>
          {cart.map((item) => (
            <div className="cart-item" key={item.name}>

              <img
                className="cart-item-image"
                src={item.image}
                alt={item.name}
              />

              <div className="cart-item-details">
                <h3 className="cart-item-name">
                  {item.name}
                </h3>

                <p className="cart-item-cost">
                  Price: ${item.cost}
                </p>

                <p>
                  Total: ${calculateTotalCost(item).toFixed(2)}
                </p>

                <div className="quantity-controls">
                  <button onClick={() => handleDecrement(item)}>
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button onClick={() => handleIncrement(item)}>
                    +
                  </button>
                </div>

                <button
                  className="cart-item-delete"
                  onClick={() => handleRemove(item)}
                >
                  Delete
                </button>

              </div>
            </div>
          ))}

          <h2>
            Total Cart Amount: $
            {calculateTotalAmount().toFixed(2)}
          </h2>
        </>
      )}

      <div className="cart-buttons">
        <button
          className="get-started-button1"
          onClick={handleCheckoutShopping}
        >
          Checkout
        </button>

        <button
          className="get-started-button"
          onClick={onContinueShopping}
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}

export default CartItem;
