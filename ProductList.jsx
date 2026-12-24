
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "./CartSlice";

const plantsArray = [
  {
    category: "Air Purifying Plants",
    plants: [
      { name: "Snake Plant", image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=400", cost: 25 },
      { name: "Peace Lily", image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=400", cost: 30 },
      { name: "Spider Plant", image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=400", cost: 20 },
      { name: "Areca Palm", image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=400", cost: 35 },
      { name: "Boston Fern", image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400", cost: 28 },
      { name: "Rubber Plant", image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400", cost: 32 }
    ]
  },
  {
    category: "Aromatic Plants",
    plants: [
      { name: "Lavender", image: "https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=400", cost: 18 },
      { name: "Mint", image: "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=400", cost: 12 },
      { name: "Rosemary", image: "https://images.unsplash.com/photo-1515586000433-45406d8e6662?w=400", cost: 15 },
      { name: "Basil", image: "https://images.unsplash.com/photo-1618375569909-3c8616cf7733?w=400", cost: 14 },
      { name: "Thyme", image: "https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?w=400", cost: 16 },
      { name: "Jasmine", image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=400", cost: 22 }
    ]
  },
  {
    category: "Low Maintenance Plants",
    plants: [
      { name: "Aloe Vera", image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400", cost: 20 },
      { name: "ZZ Plant", image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=400", cost: 27 },
      { name: "Jade Plant", image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400", cost: 19 },
      { name: "Pothos", image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=400", cost: 24 },
      { name: "Cactus", image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400", cost: 10 },
      { name: "Monstera", image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400", cost: 40 }
    ]
  }
];

function ProductList({ onHomeClick }) {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart?.items || []
  );

  const [addedToCart, setAddedToCart] = useState({});
  const [showCart, setShowCart] = useState(false);

  const calculateTotalQuantity = () => {
    return cartItems.reduce(
      (total, item) => total + item.quantity,
      0
    );
  };

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));

    setAddedToCart((prev) => ({
      ...prev,
      [plant.name]: true
    }));
  };

  const handleCartClick = () => {
    setShowCart(true);
  };

  const handlePlantsClick = () => {
    setShowCart(false);
  };

  const handleContinueShopping = () => {
    setShowCart(false);
  };

  const handleRemoveItem = (name) => {
    dispatch(removeItem(name));

    setAddedToCart((prev) => ({
      ...prev,
      [name]: false
    }));
  };

  return (
    <div className="app-container">

      <nav className="navbar">
        <div className="logo">
          <h2 onClick={onHomeClick}>
            Paradise Nursery
          </h2>
        </div>

        <div className="nav-links">
          <button onClick={onHomeClick}>Home</button>
          <button onClick={handlePlantsClick}>Plants</button>

          <button onClick={handleCartClick}>
            🛒 Cart
            <span className="cart_quantity_count">
              {calculateTotalQuantity()}
            </span>
          </button>
        </div>
      </nav>

      {!showCart ? (
        <div className="product-list-page">
          <h1>Our Plants Collection</h1>

          {plantsArray.map((category) => (
            <div key={category.category}>
              <h2>{category.category}</h2>

              <div className="product-list">
                {category.plants.map((plant) => (
                  <div className="plant-card" key={plant.name}>
                    <img
                      src={plant.image}
                      alt={plant.name}
                    />

                    <h3>{plant.name}</h3>

                    <p>${plant.cost}</p>

                    <button
                      onClick={() => handleAddToCart(plant)}
                      disabled={addedToCart[plant.name]}
                    >
                      {addedToCart[plant.name]
                        ? "Added to Cart"
                        : "Add to Cart"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="cart-page">
          <h1>Shopping Cart</h1>

          {cartItems.map((item) => (
            <div key={item.name} className="cart-item">
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <p>Price: ${item.cost}</p>
              <p>Quantity: {item.quantity}</p>

              <button onClick={() => handleRemoveItem(item.name)}>
                Remove
              </button>
            </div>
          ))}

          <button onClick={handleContinueShopping}>
            Continue Shopping
          </button>
        </div>
      )}

    </div>
  );
}

export default ProductList;
