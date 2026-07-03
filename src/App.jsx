import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductList from "./components/ProductList";
import WhyChooseUs from "./components/WhyChooseUs";
import Footer from "./components/Footer";
import "./App.css";


function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <ProductList />
      <WhyChooseUs/>
      <Footer />
    </>
  );
}

export default App;
