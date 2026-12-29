
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image: "",
    stock: "",
    status: true
  });

  useEffect(() => {
    const products = JSON.parse(
      localStorage.getItem("products") || "[]"
    );

    const product = products.find(
      (item) => item.id === Number(id)
    );

    if (!product) {
      alert("Product not found!");
      navigate("/admin/products");
      return;
    }

    setForm({
      name: product.name || "",
      description: product.description || "",
      price: product.price ?? "",
      category: product.category || "",
      image: product.image || "",
      stock: product.stock ?? 0,
      status: product.status ?? true
    });

    const savedCategories = JSON.parse(
      localStorage.getItem("categories") || "[]"
    );

    setCategories(savedCategories);
  }, [id, navigate]);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.description.trim() ||
      !form.price ||
      !form.category ||
      !form.image.trim() ||
      form.stock === ""
    ) {
      alert("Please fill all fields.");
      return;
    }

    if (
      Number(form.price) <= 0 ||
      !Number.isInteger(Number(form.stock)) ||
      Number(form.stock) < 0
    ) {
      alert("Enter a valid price and stock quantity.");
      return;
    }

    const products = JSON.parse(
      localStorage.getItem("products") || "[]"
    );

    const updatedProducts = products.map((product) =>
      product.id === Number(id)
        ? {
            ...product,
            name: form.name.trim(),
            description: form.description.trim(),
            price: Number(form.price),
            category: form.category,
            image: form.image.trim(),
            stock: Number(form.stock),
            status: form.status
          }
        : product
    );

    localStorage.setItem(
      "products",
      JSON.stringify(updatedProducts)
    );

    alert("Product updated successfully!");
    navigate("/admin/products");
  }

  return (
    <div className="admin-products">
      <h1>Edit Product</h1>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Product Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Product Description"
          value={form.description}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Product Price"
          value={form.price}
          onChange={handleChange}
          min="0.01"
          step="0.01"
          required
        />

        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          required
        >
          <option value="">Select Category</option>

          {form.category &&
            !categories.some(
              (category) => category.name === form.category
            ) && (
              <option value={form.category}>
                {form.category}
              </option>
            )}

          {categories.map((category) => (
            <option key={category.id} value={category.name}>
              {category.name}
            </option>
          ))}
        </select>

        <input
          type="url"
          name="image"
          placeholder="Product Image URL"
          value={form.image}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="stock"
          placeholder="Stock Quantity"
          value={form.stock}
          onChange={handleChange}
          min="0"
          step="1"
          required
        />

        <label>
          <input
            type="checkbox"
            name="status"
            checked={form.status}
            onChange={handleChange}
          />
          Active Product
        </label>

        <button type="submit">Update Product</button>

        <button
          type="button"
          onClick={() => navigate("/admin/products")}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}

export default EditProduct;
