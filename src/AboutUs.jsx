
import React from "react";
import "./AboutUs.css";

function AboutUs() {
  return (
    <div className="food-about">

      {/* Hero Section */}
      <section className="food-hero">
        <div className="food-hero-content">
          <span>WELCOME TO FOODIE</span>
          <h1>Good Food, <span>Good Mood!</span></h1>
          <p>
            Delicious food delivered to your doorstep.
            Explore a world of amazing vegetarian and
            non-vegetarian dishes with us.
          </p>
          <button>Explore Our Menu</button>
        </div>
      </section>

      {/* About Section */}
      <section className="food-about-section">
        <div className="food-about-image">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554"
            alt="Delicious food"
          />
        </div>

        <div className="food-about-text">
          <span className="food-subtitle">ABOUT OUR FOOD APP</span>
          <h2>We Serve Happiness on Every Plate!</h2>

          <p>
            Welcome to Foodie, your favorite destination
            for delicious food. We bring your favorite
            vegetarian and non-vegetarian meals right
            to your doorstep.
          </p>

          <p>
            From fresh vegetables to mouth-watering
            chicken and seafood dishes, we offer a
            variety of tasty meals prepared with quality
            ingredients and love.
          </p>

          <button className="food-btn">Order Now</button>
        </div>
      </section>

      {/* Food Categories */}
      <section className="food-categories">
        <h2>Explore Our Food Categories</h2>
        <p className="category-description">
          Something delicious for everyone!
        </p>

        <div className="food-category-container">

          <div className="food-category-card">
            <img
              src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd"
              alt="Vegetarian food"
            />
            <h3>🌱 Vegetarian Food</h3>
            <p>
              Fresh, healthy, and delicious vegetarian
              dishes made with love.
            </p>
          </div>

          <div className="food-category-card">
            <img
              src="https://images.unsplash.com/photo-1604908176997-125f25cc6f3d"
              alt="Non vegetarian food"
            />
            <h3>🍗 Non-Vegetarian Food</h3>
            <p>
              Enjoy delicious chicken, fish, and
              meat dishes packed with flavor.
            </p>
          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-food">
        <h2>Why Choose Us?</h2>

        <div className="why-food-container">
          <div className="why-food-card">
            <span>🥗</span>
            <h3>Fresh Ingredients</h3>
            <p>We focus on fresh and quality ingredients.</p>
          </div>

          <div className="why-food-card">
            <span>🚀</span>
            <h3>Fast Delivery</h3>
            <p>Your favorite food delivered to your doorstep.</p>
          </div>

          <div className="why-food-card">
            <span>🍽️</span>
            <h3>Wide Variety</h3>
            <p>Choose from a wide range of veg and non-veg dishes.</p>
          </div>

          <div className="why-food-card">
            <span>❤️</span>
            <h3>Customer Satisfaction</h3>
            <p>Your happiness and satisfaction are our priority.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <section className="food-footer">
        <h2>Hungry? Let's Make Your Day Delicious!</h2>
        <p>
          Order your favorite veg or non-veg food today
          and enjoy every bite.
        </p>
        <button>Order Your Favorite Food</button>
      </section>

    </div>
  );
}

export default AboutUs;
