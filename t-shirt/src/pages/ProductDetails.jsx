import { useParams, Link } from "react-router-dom";

function ProductDetails({ products }) {
  const { id } = useParams();

  const product = products.find(
    (p) => p.id === Number(id)
  );

  if (!product) {
    return <h2>Product not found</h2>;
  }

  return (
    <div className="details-page">
      <img
        src={product.image}
        alt={product.name}
      />

      <h1>{product.name}</h1>

      <p>
        <strong>Category:</strong>{" "}
        {product.category}
      </p>

      <p>
        <strong>Description:</strong>{" "}
        {product.description}
      </p>

      <p>
        <strong>Specifications:</strong>{" "}
        {product.specs}
      </p>

      <p>
        <strong>Rating:</strong> ⭐
        {product.rating}
      </p>

      <p>
        <strong>Price:</strong> ₱
        {product.price}
      </p>

      <Link to="/" className="details-btn">
        Back
      </Link>
    </div>
  );
}

export default ProductDetails;