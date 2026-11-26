import "./App.css";
import Hero from "./Hero/Hero";
import Features from "./Features/Features";
import Navbar from "./Navbar/Navbar";
import Reviews from "./Reviews/Reviews";
import Pricing from "./Pricing/Pricing";
import Footer from "./Footer/Footer";
import { useEffect } from "react";

function App() {
  useEffect(() => {
    window.history.replaceState(null, "", "/");
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Reviews />
      <Pricing />
      <Footer />
    </>
  );
}

export default App;
