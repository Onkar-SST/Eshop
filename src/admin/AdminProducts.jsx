
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const defaultProducts = [
  {
    id: 1,
    name: "Laptop",
    description: "High-performance laptop",
    price: 55000,
    category: "Electronics",
    image: "",
    stock: 10,
    status: true
  },
  {
    id: 2,
    name: "Headphones",
    description: "Wireless headphones",
    price: 2500,
    category: "Accessories",
    image: "",
    stock: 20,
    status: true
  },
  {
    id: 3,
    name: "Smart Watch",
    description: "Smart fitness watch",
    price: 4000,
    category: "Electronics",
    image: "",
    stock: 5,
    status: false
  }
];

function AdminProducts() {
  const [products, setProducts] = useState(() => {
    try {
      const savedProducts = localStorage.getItem("products");
      return savedProducts
        ? JSON.parse(savedProducts)
        : defaultProducts;
    } catch {
      return defaultProducts;
    }
  });

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const toggleStatus = (id) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === id
          ? { ...product, status: !product.status }
          : product
      )
    );
  };

  const deleteProduct = (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    setProducts((prev) =>
      prev.filter((product) => product.id !== id)
    );
  };

  return (
    <div className="admin-products">
      <h1>Manage Products</h1>

      <h3>Total Products: {products.length}</h3>

      <Link to="/admin/add-product">
        <button type="button">+ Add Product</button>
      </Link>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Image</th>
            <th>Name</th>
            <th>Description</th>
            <th>Price</th>
            <th>Category</th>
            <th>Stock</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.id}</td>

              <td>
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    width="60"
                    height="60"
                    style={{ objectFit: "cover" }}
                  />
                ) : (
                  "No Image"
                )}
              </td>

              <td>{product.name}</td>
              <td>{product.description || "—"}</td>
              <td>₹{product.price}</td>
              <td>{product.category}</td>
              <td>{product.stock ?? 0}</td>

              <td>
                <button onClick={() => toggleStatus(product.id)}>
                  {product.status ? "Active" : "Inactive"}
                </button>
              </td>

              <td>
                <Link to={`/admin/edit-product/${product.id}`}>
                  <button type="button">Edit</button>
                </Link>

                <button
                  type="button"
                  onClick={() => deleteProduct(product.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminProducts;
