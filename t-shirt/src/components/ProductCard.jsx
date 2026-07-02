import { Link } from "react-router-dom";

function ProductCard({
  product,
  increaseQty,
  decreaseQty,
}) {
  const subtotal = product.price * product.quantity;

  const ratingStars = Array.from(
    { length: product.rating },
    () => "★"
  ).join("");

  return (
    <div className="card">
      <div className="card-image">
        <img src={product.image} alt={product.name} />
        <span className="price-tag">₱{product.price}</span>
      </div>

      <div className="card-body">
        <div className="card-header">
          <h2>{product.name}</h2>
          <span className="category-pill">
            {product.category}
          </span>
        </div>

        <p className="card-description">
          {product.description}
        </p>

        <div className="card-meta">
          <span className="rating-badge">
            {ratingStars}
          </span>
          <span
            className={
              product.quantity < 5
                ? "stock-pill low-stock"
                : "stock-pill normal-stock"
            }
          >
            {product.quantity} in stock
          </span>
        </div>

        <div className="card-subtotal">
          <strong>Subtotal:</strong> ₱{subtotal}
        </div>

        <div className="card-actions">
          <div className="buttons">
            <button onClick={() => decreaseQty(product.id)}>
              -
            </button>
            <button onClick={() => increaseQty(product.id)}>
              +
            </button>
          </div>

          <div className="cta-row">
            {product.quantity > 0 ? (
              <button className="cart-btn">Add to Cart</button>
            ) : (
              <button className="cart-btn disabled" disabled>
                Out of Stock
              </button>
            )}

            <Link to={`/product/${product.id}`} className="details-btn">
              View Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;