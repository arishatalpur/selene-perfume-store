import ProductCard from "./ProductCard";
import Chanel from "../assets/Chance.jpg";
import Burburry from "../assets/MyBurburry.jpg";
import armaf from "../assets/armaf.jpg";

function ProductList() {
const products = [
  {
    id: 1,
    name: "Chanel Chance",
    price: 3000,
    image: Chanel,
  },
  {
    id: 2,
    name: "My Burburry",
    price: 2790,
    image: Burburry,
  },
  {
    id: 3,
    name: "Club De Nuit",
    price: 3500,
    image: armaf,
  },
];

  return (
    <section className="products-section">
      <div className="section-title">
  <span></span>
  <h2>Best Sellers</h2>
  <span></span>
</div>

<div className="flower">❦</div>

      <div className="product-list">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            image={product.image}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductList;