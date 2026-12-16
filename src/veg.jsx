
import React from "react";
import "./Veg.css";

import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Veg() {
  const dispatch = useDispatch();

  const foods = [
    { id: 1, name: "Paneer Butter Masala", price: 249, rating: 4.8, category: "North Indian", time: "25 min", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=700", offer: "20% OFF" },
    { id: 2, name: "Veg Biryani", price: 199, rating: 4.6, category: "Biryani", time: "20 min", image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=700", offer: "15% OFF" },
    { id: 3, name: "Masala Dosa", price: 120, rating: 4.7, category: "South Indian", time: "15 min", image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=700", offer: "10% OFF" },
    { id: 4, name: "Chole Bhature", price: 160, rating: 4.5, category: "North Indian", time: "20 min", image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=700", offer: "20% OFF" },
    { id: 5, name: "Veg Pizza", price: 299, rating: 4.6, category: "Italian", time: "30 min", image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=700", offer: "30% OFF" },
    { id: 6, name: "Veg Burger", price: 149, rating: 4.3, category: "Fast Food", time: "15 min", image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=700", offer: "10% OFF" },
    { id: 7, name: "Hakka Noodles", price: 179, rating: 4.4, category: "Chinese", time: "20 min", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=700", offer: "15% OFF" },
    { id: 8, name: "Veg Manchurian", price: 169, rating: 4.5, category: "Chinese", time: "20 min", image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=700", offer: "20% OFF" },
    { id: 9, name: "Paneer Tikka", price: 229, rating: 4.7, category: "Starters", time: "25 min", image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=700", offer: "15% OFF" },
    { id: 10, name: "Margherita Pizza", price: 249, rating: 4.5, category: "Italian", time: "25 min", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=700", offer: "20% OFF" },
    { id: 11, name: "Pav Bhaji", price: 130, rating: 4.6, category: "Street Food", time: "15 min", image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=700", offer: "10% OFF" },
    { id: 12, name: "Veg Fried Rice", price: 159, rating: 4.4, category: "Chinese", time: "20 min", image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=700", offer: "15% OFF" },
    { id: 13, name: "Aloo Paratha", price: 99, rating: 4.5, category: "Breakfast", time: "15 min", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=700", offer: "10% OFF" },
    { id: 14, name: "Malai Kofta", price: 239, rating: 4.7, category: "North Indian", time: "25 min", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=700", offer: "20% OFF" },
    { id: 15, name: "Veg Momos", price: 119, rating: 4.4, category: "Tibetan", time: "15 min", image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=700", offer: "10% OFF" },
    { id: 16, name: "Idli Sambar", price: 89, rating: 4.6, category: "South Indian", time: "15 min", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=700", offer: "10% OFF" },
    { id: 17, name: "Palak Paneer", price: 219, rating: 4.5, category: "North Indian", time: "25 min", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=700", offer: "15% OFF" },
    { id: 18, name: "Veg Sandwich", price: 109, rating: 4.3, category: "Snacks", time: "10 min", image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=700", offer: "10% OFF" },
    { id: 19, name: "Gulab Jamun", price: 89, rating: 4.8, category: "Desserts", time: "10 min", image: "https://images.unsplash.com/photo-1666190092159-9c3b9e9f7a7d?w=700", offer: "10% OFF" },
    { id: 20, name: "Veg Thali", price: 199, rating: 4.7, category: "Indian Meals", time: "25 min", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=700", offer: "20% OFF" }
  ];

  // Add food to cart with Toastify
  const handleAddToCart = (food) => {
    dispatch(addToCart(food));

    toast.success(
      `${food.name} added to cart successfully!`,
      {
        position: "bottom-center",
        autoClose: 2000,
        theme: "colored"
      }
    );
  };

  // Favorite notification
  const handleFavorite = (food) => {
    toast.info(`${food.name} added to favorites!`);
  };

  return (
    <div className="veg-page">

      {/* Toast Container */}
      <ToastContainer
        position="bottom-center"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="colored"
      />

      {/* Hero Section */}
      <div className="veg-hero">
        <div className="hero-text">

          <span>100% PURE VEGETARIAN</span>

          <h1>Delicious Veg Food</h1>

          <p>
            Fresh flavours, amazing taste and happiness in every bite.
          </p>

          <button
            onClick={() =>
              document.getElementById("veg-food-list")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Explore Food ↓
          </button>

        </div>
      </div>

      {/* Heading Section */}
      <div className="veg-heading">
        <div>
          <h2>Explore Vegetarian Dishes</h2>
          <p>Discover your favourite food today</p>
        </div>

        <span>{foods.length} Delicious Items</span>
      </div>

      {/* Food Grid */}
      <div className="veg-food-grid" id="veg-food-list">

        {foods.map((food) => (

          <div className="veg-food-card" key={food.id}>

            {/* Food Image */}
            <div className="veg-food-img">

              <img
                src={food.image}
                alt={food.name}
                loading="lazy"
              />

              <span className="veg-discount">
                {food.offer}
              </span>

              {/* Veg Indicator */}
              <span className="veg-mark">
                <span></span>
              </span>

              {/* Favorite Button */}
              <button
                className="veg-fav"
                aria-label={`Favorite ${food.name}`}
                onClick={() => handleFavorite(food)}
              >
                ♡
              </button>

            </div>

            {/* Food Details */}
            <div className="veg-food-details">

              <div className="veg-food-title">

                <h3>{food.name}</h3>

                <span className="veg-stars">
                  ★ {food.rating}
                </span>

              </div>

              <p className="veg-food-category">
                {food.category}
              </p>

              {/* Price and Delivery Time */}
              <div className="veg-food-bottom">

                <h4>₹{food.price}</h4>

                <span>◷ {food.time}</span>

              </div>

              {/* Add To Cart Button */}
              <button
                className="veg-cart-btn"
                onClick={() => handleAddToCart(food)}
              >
                🛒 Add To Cart
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Veg;
