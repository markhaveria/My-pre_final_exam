import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import ProductList from "./components/ProductList";
import AddProductForm from "./components/AddProductForm";
import ProductDetails from "./pages/ProductDetails";

const defaultProducts = [
  {
    id: 1,
    name: "Urban Black Tee",
    category: "Streetwear",
    description: "Stylish oversized black t-shirt.",
    specs: "100% Cotton",
    rating: 5,
    price: 599,
    quantity: 3,
    image:
      "https://i.etsystatic.com/24130989/r/il/e8829b/4372272183/il_fullxfull.4372272183_f6b4.jpg",
  },
  {
    id: 2,
    name: "Minimal White Shirt",
    category: "Casual",
    description: "Minimal clean white shirt.",
    specs: "Premium Cotton",
    rating: 4,
    price: 499,
    quantity: 8,
    image:
      "https://i.pinimg.com/originals/99/23/5f/99235f63f4d8b51064c3e0c21084a888.jpg",
  },
  {
    id: 3,
    name: "Vintage Graphic Tee",
    category: "Graphic",
    description: "Retro graphic t-shirt.",
    specs: "Polyester Blend",
    rating: 5,
    price: 799,
    quantity: 2,
    image:
      "https://i.pinimg.com/originals/97/c6/9a/97c69a128d760b48bb48fa0349586c37.jpg",
  },
];

function App() {
  const [products, setProducts] = useState(defaultProducts);

  const addProduct = (newProduct) => {
    setProducts([...products, newProduct]);
  };

  const increaseQty = (id) => {
    setProducts(
      products.map((p) =>
        p.id === id
          ? { ...p, quantity: p.quantity + 1 }
          : p
      )
    );
  };

  const decreaseQty = (id) => {
    setProducts(
      products.map((p) =>
        p.id === id && p.quantity > 0
          ? { ...p, quantity: p.quantity - 1 }
          : p
      )
    );
  };

  const totalValue = products.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="container">
            <header className="hero">
              <div>
                <span className="eyebrow">
                  Premium t-shirts for every look
                </span>
                <h1>Haveria T-Shirt Shop</h1>
                <p className="tagline">
                  Explore stylish streetwear, casual essentials, and bold graphic
                  tees. all in one clean shopping experience.
                </p>
              </div>
            </header>

            <div className="summary-card">
              <div>
                <span>Total products</span>
                <strong>{products.length}</strong>
              </div>
              <div>
                <span>Inventory value</span>
                <strong>₱{totalValue.toLocaleString()}</strong>
              </div>
              <div>
                <span>Available styles</span>
                <strong>Streetwear • Casual • Graphic</strong>
              </div>
            </div>

            <div className="content-layout">
              <section className="product-panel">
                <ProductList
                  products={products}
                  increaseQty={increaseQty}
                  decreaseQty={decreaseQty}
                />
              </section>

              <aside className="form-panel">
                <AddProductForm
                  products={products}
                  addProduct={addProduct}
                />
              </aside>
            </div>

            <h2 className="total">
              Overall Total: ₱{totalValue.toLocaleString()}
            </h2>
          </div>
        }
      />

      <Route
        path="/product/:id"
        element={<ProductDetails products={products} />}
      />
    </Routes>
  );
}

export default App;