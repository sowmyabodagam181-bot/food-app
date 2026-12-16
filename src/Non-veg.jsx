
import React from "react";
import "./NonVeg.css";

import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function NonVeg() {
  const dispatch = useDispatch();

  const foods = [
    {
      id: 1,
      name: "Chicken Biryani",
      category: "Hyderabadi Special",
      price: 249,
      rating: 4.8,
      time: "25 min",
      offer: "20% OFF",
      image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600"
    },
    {
      id: 2,
      name: "Butter Chicken",
      category: "North Indian",
      price: 299,
      rating: 4.7,
      time: "30 min",
      offer: "15% OFF",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600"
    },
    {
      id: 3,
      name: "Chicken Tikka",
      category: "Starters",
      price: 229,
      rating: 4.6,
      time: "20 min",
      offer: "10% OFF",
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600"
    },
    {
      id: 4,
      name: "Chicken 65",
      category: "South Indian",
      price: 199,
      rating: 4.5,
      time: "20 min",
      offer: "15% OFF",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600"
    },
    {
      id: 5,
      name: "Grilled Chicken",
      category: "Continental",
      price: 349,
      rating: 4.7,
      time: "35 min",
      offer: "20% OFF",
      image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=600"
    },
    {
      id: 6,
      name: "Chicken Burger",
      category: "Fast Food",
      price: 179,
      rating: 4.4,
      time: "15 min",
      offer: "10% OFF",
      image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600"
    },
    {
      id: 7,
      name: "Chicken Shawarma",
      category: "Middle Eastern",
      price: 149,
      rating: 4.5,
      time: "15 min",
      offer: "15% OFF",
      image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600"
    },
    {
      id: 8,
      name: "Fish Fry",
      category: "Seafood",
      price: 259,
      rating: 4.6,
      time: "25 min",
      offer: "10% OFF",
      image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600"
    },
    {
      id: 9,
      name: "Mutton Biryani",
      category: "Hyderabadi Special",
      price: 329,
      rating: 4.9,
      time: "30 min",
      offer: "20% OFF",
      image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600"
    },
    {
      id: 10,
      name: "Chicken Wings",
      category: "Starters",
      price: 219,
      rating: 4.5,
      time: "20 min",
      offer: "15% OFF",
      image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=600"
    },
    {
      id: 11,
      name: "Egg Biryani",
      category: "Biryani",
      price: 169,
      rating: 4.4,
      time: "20 min",
      offer: "10% OFF",
      image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600"
    },
    {
      id: 12,
      name: "Prawn Masala",
      category: "Seafood",
      price: 299,
      rating: 4.7,
      time: "25 min",
      offer: "20% OFF",
      image: "https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=600"
    },
    {
      id: 13,
      name: "Chicken Kebab",
      category: "Mughlai",
      price: 249,
      rating: 4.6,
      time: "25 min",
      offer: "15% OFF",
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600"
    },
    {
      id: 14,
      name: "Mutton Curry",
      category: "Indian Curry",
      price: 319,
      rating: 4.8,
      time: "35 min",
      offer: "20% OFF",
      image: "https://images.unsplash.com/photo-1545247181-516773cae754?w=600"
    },
    {
      id: 15,
      name: "Chicken Noodles",
      category: "Chinese",
      price: 189,
      rating: 4.4,
      time: "20 min",
      offer: "10% OFF",
      image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600"
    },
    {
      id: 16,
      name: "Fish Curry",
      category: "South Indian",
      price: 269,
      rating: 4.6,
      time: "30 min",
      offer: "15% OFF",
      image: "https://images.unsplash.com/photo-1579631542720-3a87824fff86?w=600"
    },
    {
      id: 17,
      name: "Chicken Fried Rice",
      category: "Chinese",
      price: 199,
      rating: 4.5,
      time: "20 min",
      offer: "10% OFF",
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600"
    },
    {
      id: 18,
      name: "Chicken Lollipop",
      category: "Starters",
      price: 229,
      rating: 4.7,
      time: "25 min",
      offer: "20% OFF",
      image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=600"
    },
    {
      id: 19,
      name: "Egg Curry",
      category: "Indian Curry",
      price: 149,
      rating: 4.3,
      time: "20 min",
      offer: "10% OFF",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600"
    },
    {
      id: 20,
      name: "Chicken Tandoori",
      category: "Mughlai",
      price: 299,
      rating: 4.8,
      time: "30 min",
      offer: "20% OFF",
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600"
    }
  ];

  // Add food to cart
  const handleAddToCart = (food) => {
    dispatch(addToCart(food));

    toast.success(
      `${food.name} added to cart successfully!`
    );
  };

  // Add food to favorites
  const handleFavorite = (food) => {
    toast.info(`${food.name} added to favorites!`);
  };

  return (
    <div className="nonveg-page">

      {/* Toast Notifications */}
      <ToastContainer
        position="bottom-center"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        pauseOnHover
        theme="colored"
      />

      {/* Header Section */}
      <div className="nonveg-header">
        <div>
          <span className="nonveg-tag">
            DELICIOUS NON-VEG FOOD
          </span>

          <h1>Explore Non-Veg Dishes 🍗</h1>

          <p>
            Enjoy delicious flavours and freshly prepared meals.
          </p>
        </div>
      </div>

      {/* Section Heading */}
      <div className="nonveg-heading">
        <div>
          <h2>Popular Non-Veg Dishes</h2>
          <p>Discover your favourite food</p>
        </div>

        <span>{foods.length} Items</span>
      </div>

      {/* Food Grid */}
      <div className="nonveg-grid">

        {foods.map((food) => (

          <div className="nonveg-card" key={food.id}>

            {/* Food Image */}
            <div className="nonveg-image-box">

              <img
                src={food.image}
                alt={food.name}
                loading="lazy"
              />

              {/* Offer */}
              <span className="nonveg-offer">
                {food.offer}
              </span>

              {/* Non-Veg Indicator */}
              <span className="nonveg-symbol">
                <span></span>
              </span>

              {/* Favorite Button */}
              <button
                className="nonveg-heart"
                aria-label={`Favorite ${food.name}`}
                onClick={() => handleFavorite(food)}
              >
                ♡
              </button>

            </div>

            {/* Food Details */}
            <div className="nonveg-details">

              <div className="nonveg-title-row">

                <h3>{food.name}</h3>

                <span className="nonveg-rating">
                  ★ {food.rating}
                </span>

              </div>

              <p className="nonveg-category">
                {food.category}
              </p>

              {/* Price and Time */}
              <div className="nonveg-info">

                <h4>₹{food.price}</h4>

                <span>◷ {food.time}</span>

              </div>

              {/* Add to Cart */}
              <button
                className="nonveg-cart-btn"
                onClick={() => handleAddToCart(food)}
              >
                🛒 Add to Cart
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default NonVeg;
