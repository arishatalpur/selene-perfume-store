function ProductCard({ image, name, price }) {
  return (
    <div className="product-card">
      <img src={image} alt={name} />

      <h3>{name}</h3>

      <div className="stars">★★★★★</div>

      <p className="reviews">120 reviews</p>

      <p className="price">Rs. {price}</p>

      <button className="cart-btn">ADD TO CART</button>
    </div>
  );
}

export default ProductCard;