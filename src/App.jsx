import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Home from "./Home";
import Veg from "./veg";
import NonVeg from "./Non-veg";
import AboutUs from "./AboutUs";
import Cart from "./Cart";
import { useSelector } from "react-redux";

function App() {
    let cartItems = useSelector(globalState => globalState.cart); 

  return (
 <BrowserRouter>
 <Link to="/home">Home</Link>
 <Link to="/veg">Veg</Link>
 <Link to="/non-veg">Non-Veg</Link>
 <Link to="/about-us">About Us</Link>
 <Link to="/cart">Cart {cartItems.length}</Link>
 <Routes>
   <Route path="/home" element={<Home />} />
   <Route path="/veg" element={<Veg />} />
   <Route path="/non-veg" element={<NonVeg />} />
   <Route path="/about-us" element={<AboutUs />} />
   <Route path="/cart" element={<Cart />} />
 </Routes>
 </BrowserRouter>
  );
}
export default App;