
import { useState, useEffect } from "react";

function CategoryManagement() {
  const [categories, setCategories] = useState(() => {
    const savedCategories = localStorage.getItem("categories");

    return savedCategories
      ? JSON.parse(savedCategories)
      : [
          { id: 1, name: "Electronics" },
          { id: 2, name: "Accessories" },
          { id: 3, name: "Clothing" }
        ];
  });

  const [categoryName, setCategoryName] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("categories", JSON.stringify(categories));
  }, [categories]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = categoryName.trim();

    if (!name) {
      alert("Please enter a category name");
      return;
    }

    const alreadyExists = categories.some(
      (category) =>
        category.name.toLowerCase() === name.toLowerCase() &&
        category.id !== editId
    );

    if (alreadyExists) {
      alert("Category already exists");
      return;
    }

    if (editId !== null) {
      setCategories(
        categories.map((category) =>
          category.id === editId
            ? { ...category, name }
            : category
        )
      );

      setEditId(null);
    } else {
      const newCategory = {
        id: categories.length > 0
         ? Math.max(...categories.map((category) => category.id)) + 1
        : 1,
        name
    };
      setCategories([...categories, newCategory]);
    }

    setCategoryName("");
  };

  const handleEdit = (category) => {
    setCategoryName(category.name);
    setEditId(category.id);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (confirmDelete) {
      setCategories(
        categories.filter((category) => category.id !== id)
      );
    }
  };

  const handleCancel = () => {
    setCategoryName("");
    setEditId(null);
  };

  return (
    <div className="category-management">
      <h2>Category Management</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter category name"
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
        />

        <button type="submit">
          {editId !== null ? "Update Category" : "Add Category"}
        </button>

        {editId !== null && (
          <button type="button" onClick={handleCancel}>
            Cancel
          </button>
        )}
      </form>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Category Name</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {categories.map((category) => (
            <tr key={category.id}>
              <td>{category.id}</td>
              <td>{category.name}</td>

              <td>
                <button onClick={() => handleEdit(category)}>
                  Edit
                </button>

                <button onClick={() => handleDelete(category.id)}>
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

export default CategoryManagement;
