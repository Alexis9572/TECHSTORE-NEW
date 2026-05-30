import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Products from "./components/Products";
import Footer from "./components/Footer";
import Contact from "./components/Contact";

function App() {

  const [cart, setCart] = useState([]);

  return (
    <>
      <Navbar cart={cart} />
      <Hero />
      <Products cart={cart} setCart={setCart} />
      <Contact />
      <Footer />
      
    </>
  );
}

export default App;