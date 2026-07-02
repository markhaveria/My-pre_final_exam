import { useState } from "react";
import ProductCard from "./ProductCard";

function ProductList({
  products,
  increaseQty,
  decreaseQty,
}) {
  const [filter, setFilter] =
    useState("All");

  const filteredProducts =
    filter === "All"
      ? products
      : products.filter(
          (p) => p.category === filter
        );

  return (
    <>
      <div className="filter">
        <select
          onChange={(e) =>
            setFilter(e.target.value)
          }
        >
          <option>All</option>
          <option>Streetwear</option>
          <option>Casual</option>
          <option>Graphic</option>
        </select>
      </div>

      <div className="products">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            increaseQty={increaseQty}
            decreaseQty={decreaseQty}
          />
        ))}
      </div>
    </>
  );
}

export default ProductList;