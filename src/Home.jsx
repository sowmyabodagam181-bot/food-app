
import React from "react";
import "./Home.css";

function Home() {

  const categories = [
    {
      name: "Vegetarian",
      description: "Fresh & delicious veg food",
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600",
      link: "/veg"
    },
    {
      name: "Non-Vegetarian",
      description: "Tasty chicken and meat dishes",
      image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600",
      link: "/nonveg"
    },
    {
      name: "Biryani",
      description: "Authentic biryani specials",
      image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600",
      link: "/nonveg"
    },
    {
      name: "Fast Food",
      description: "Burgers, pizza and more",
      image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600",
      link: "/veg"
    }
  ];

  const popularFoods = [
    {
      id: 1,
      name: "Paneer Butter Masala",
      category: "North Indian",
      price: 249,
      rating: 4.8,
      time: "25 min",
      type: "Veg",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600"
    },
    {
      id: 2,
      name: "Chicken Biryani",
      category: "Hyderabadi Special",
      price: 249,
      rating: 4.9,
      time: "30 min",
      type: "Non-Veg",
      image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600"
    },
    {
      id: 3,
      name: "Masala Dosa",
      category: "South Indian",
      price: 120,
      rating: 4.7,
      time: "15 min",
      type: "Veg",
      image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600"
    },
    {
      id: 4,
      name: "Butter Chicken",
      category: "North Indian",
      price: 299,
      rating: 4.8,
      time: "30 min",
      type: "Non-Veg",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600"
    },
    {
      id: 5,
      name: "Veg Pizza",
      category: "Italian",
      price: 299,
      rating: 4.6,
      time: "25 min",
      type: "Veg",
      image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600"
    },
    {
      id: 6,
      name: "Chicken Tikka",
      category: "Starters",
      price: 229,
      rating: 4.7,
      time: "25 min",
      type: "Non-Veg",
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600"
    },
    {
      id: 7,
      name: "Veg Burger",
      category: "Fast Food",
      price: 149,
      rating: 4.5,
      time: "15 min",
      type: "Veg",
      image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=600"
    },
    {
      id: 8,
      name: "Chicken Wings",
      category: "Starters",
      price: 219,
      rating: 4.6,
      time: "20 min",
      type: "Non-Veg",
      image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=600"
    }
  ];

  return (
    <div className="home-page">

      {/* NAVBAR */}

      <nav className="home-navbar">

        <a href="/" className="home-logo">
          Food<span>ie.</span>
        </a>

        <div className="home-nav-links">
          <a href="/">Home</a>
          <a href="/veg">Veg</a>
          <a href="/nonveg">Non-Veg</a>
        </div>

        <div className="home-search">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search for food..."
          />
        </div>

        <button
          className="home-login"
          onClick={() => alert("Login page coming soon!")}
        >
          Login
        </button>

      </nav>

      {/* HERO SECTION */}

      <section className="home-hero">

        <div className="home-hero-content">

          <span className="home-hero-tag">
            DELICIOUS FOOD, HAPPY LIFE
          </span>

          <h1>
            Discover the Best
            <span> Food Near You!</span>
          </h1>

          <p>
            From delicious vegetarian meals to mouth-watering
            non-vegetarian dishes, discover your favourite food
            and enjoy every bite.
          </p>

          <div className="home-hero-buttons">

            <a href="/veg" className="hero-btn primary-btn">
              Explore Veg Food
            </a>

            <a href="/nonveg" className="hero-btn secondary-btn">
              Explore Non-Veg
            </a>

          </div>

          <div className="home-hero-stats">
            <div>
              <h3>20+</h3>
              <p>Food Choices</p>
            </div>

            <div>
              <h3>4.8★</h3>
              <p>Top Rated</p>
            </div>

            <div>
              <h3>30 min</h3>
              <p>Fast Delivery</p>
            </div>
          </div>

        </div>

      </section>

      {/* CATEGORIES */}

      <section className="home-section">

        <div className="home-section-title">
          <div>
            <h2>Explore Categories</h2>
            <p>Choose your favourite food category</p>
          </div>
        </div>

        <div className="category-grid">

          {categories.map((category, index) => (

            <a
              href={category.link}
              className="category-card"
              key={index}
            >

              <div className="category-image">
                <img src={category.image} alt={category.name} />
              </div>

              <div className="category-content">
                <h3>{category.name}</h3>
                <p>{category.description}</p>
                <span>Explore Now →</span>
              </div>

            </a>

          ))}

        </div>

      </section>

      {/* SPECIAL OFFER */}

      <section className="home-offer">

        <div>
          <span>LIMITED TIME OFFER</span>
          <h2>Delicious Food, Amazing Deals!</h2>
          <p>Enjoy exciting offers on your favourite food orders.</p>
          <a href="/veg">Explore Food →</a>
        </div>

        <div className="offer-discount">
          <strong>30%</strong>
          <span>OFF</span>
        </div>

      </section>

      {/* POPULAR FOOD */}

      <section className="home-section">

        <div className="home-section-title">
          <div>
            <h2>Popular Dishes</h2>
            <p>Customer favourites you should try</p>
          </div>

          <a href="/veg" className="view-all">
            View All →
          </a>
        </div>

        <div className="popular-grid">

          {popularFoods.map((food) => (

            <div className="popular-card" key={food.id}>

              <div className="popular-image">

                <img src={food.image} alt={food.name} loading="lazy" />

                <span className="popular-type">
                  {food.type === "Veg" ? "🟢 VEG" : "🔴 NON-VEG"}
                </span>

                <span className="popular-rating">
                  ★ {food.rating}
                </span>

              </div>

              <div className="popular-details">

                <h3>{food.name}</h3>

                <p>{food.category}</p>

                <div className="popular-info">
                  <strong>₹{food.price}</strong>
                  <span>◷ {food.time}</span>
                </div>

                <button
                  onClick={() => alert(`${food.name} added to cart!`)}
                >
                  + Add to Cart
                </button>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* WHY CHOOSE US */}

      <section className="home-benefits">

        <h2>Why Choose Foodie?</h2>
        <p className="benefits-subtitle">
          Making your food ordering experience better.
        </p>

        <div className="benefits-grid">

          <div className="benefit-card">
            <span>🍽️</span>
            <h3>Quality Food</h3>
            <p>Enjoy delicious meals and a wide variety of choices.</p>
          </div>

          <div className="benefit-card">
            <span>🚀</span>
            <h3>Fast Delivery</h3>
            <p>Get your favourite food delivered conveniently.</p>
          </div>

          <div className="benefit-card">
            <span>💰</span>
            <h3>Best Offers</h3>
            <p>Discover exciting deals and affordable food options.</p>
          </div>

          <div className="benefit-card">
            <span>❤️</span>
            <h3>Customer Love</h3>
            <p>Simple ordering and a delightful food experience.</p>
          </div>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="home-footer">

        <div className="footer-content">

          <div>
            <h2>Food<span>ie.</span></h2>
            <p>
              Delicious food, great taste and happiness
              delivered to your doorstep.
            </p>
          </div>

          <div>
            <h3>Quick Links</h3>
            <a href="/">Home</a>
            <a href="/veg">Vegetarian</a>
            <a href="/nonveg">Non-Vegetarian</a>
          </div>

          <div>
            <h3>Contact</h3>
            <p>Email: support@foodie.com</p>
            <p>Phone: +91 98765 43210</p>
          </div>

        </div>

        <div className="footer-bottom">
          © 2026 Foodie. All Rights Reserved.
        </div>

      </footer>

    </div>
  );
}

export default Home;
