import "./ProductCard.css";

function ProductCard({ name, price }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>Price: ₹{price}</p>
      <button>Buy Now</button>
    </div>
  );
}

export default ProductCard;