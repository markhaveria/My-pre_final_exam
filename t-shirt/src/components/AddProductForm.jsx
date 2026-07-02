import { useState } from "react";

function AddProductForm({
  products,
  addProduct,
}) {
  const [form, setForm] = useState({
    name: "",
    category: "",
    description: "",
    specs: "",
    rating: "",
    price: "",
    quantity: "",
    image: "",
  });

  const handleSubmit = () => {
    const {
      name,
      category,
      description,
      specs,
      rating,
      price,
      quantity,
      image,
    } = form;

    if (
      !name ||
      !category ||
      !description ||
      !specs ||
      !rating ||
      !price ||
      !quantity ||
      !image
    ) {
      alert("Please fill all fields");
      return;
    }

    addProduct({
      id: products.length + 1,
      ...form,
      rating: Number(rating),
      price: Number(price),
      quantity: Number(quantity),
    });

    setForm({
      name: "",
      category: "",
      description: "",
      specs: "",
      rating: "",
      price: "",
      quantity: "",
      image: "",
    });
  };

  return (
    <div className="form">
      <h2>Add Product</h2>

      <input
        type="text"
        placeholder="Product Name"
        value={form.name}
        onChange={(e) =>
          setForm({
            ...form,
            name: e.target.value,
          })
        }
      />

      <input
        type="text"
        placeholder="Category"
        value={form.category}
        onChange={(e) =>
          setForm({
            ...form,
            category: e.target.value,
          })
        }
      />

      <input
        type="text"
        placeholder="Description"
        value={form.description}
        onChange={(e) =>
          setForm({
            ...form,
            description: e.target.value,
          })
        }
      />

      <input
        type="text"
        placeholder="Specifications"
        value={form.specs}
        onChange={(e) =>
          setForm({
            ...form,
            specs: e.target.value,
          })
        }
      />

      <input
        type="number"
        placeholder="Rating"
        value={form.rating}
        onChange={(e) =>
          setForm({
            ...form,
            rating: e.target.value,
          })
        }
      />

      <input
        type="number"
        placeholder="Price"
        value={form.price}
        onChange={(e) =>
          setForm({
            ...form,
            price: e.target.value,
          })
        }
      />

      <input
        type="number"
        placeholder="Quantity"
        value={form.quantity}
        onChange={(e) =>
          setForm({
            ...form,
            quantity: e.target.value,
          })
        }
      />

      <input
        type="text"
        placeholder="Image URL"
        value={form.image}
        onChange={(e) =>
          setForm({
            ...form,
            image: e.target.value,
          })
        }
      />

      <button onClick={handleSubmit}>
        Add Product
      </button>
    </div>
  );
}

export default AddProductForm;