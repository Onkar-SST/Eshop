
import { useState, useEffect } from "react";

function AdminDashboard() {
  const admin = JSON.parse(
    localStorage.getItem("currentAdmin") || "null"
  );

  const getStats = () => {
    const products = JSON.parse(
      localStorage.getItem("products") || "[]"
    );

    const categories = JSON.parse(
      localStorage.getItem("categories") || "[]"
    );

    const orders = JSON.parse(
      localStorage.getItem("orders") || "[]"
    );

    return {
      totalProducts: products.length,

      activeProducts: products.filter(
        (product) => product.status === true
      ).length,

      totalCategories: categories.length,

      totalOrders: orders.length,

      pendingOrders: orders.filter(
        (order) => order.status === "Pending"
      ).length,

      deliveredOrders: orders.filter(
        (order) => order.status === "Delivered"
      ).length
    };
  };

  const [stats, setStats] = useState(getStats);

  useEffect(() => {
  const updateStats = () => {
    setStats(getStats());
  };

  // Load latest data when dashboard opens
  updateStats();

  // Listen for order changes
  window.addEventListener("ordersUpdated", updateStats);
  window.addEventListener("storage", updateStats);
  window.addEventListener("focus", updateStats);

  return () => {
    window.removeEventListener("ordersUpdated", updateStats);
    window.removeEventListener("storage", updateStats);
    window.removeEventListener("focus", updateStats);
  };
}, []);

  const dashboardCards = [
    {
      title: "Total Products",
      count: stats.totalProducts,
      icon: "📦",
      color: "#dbeafe"
    },
    {
      title: "Active Products",
      count: stats.activeProducts,
      icon: "✅",
      color: "#dcfce7"
    },
    {
      title: "Total Categories",
      count: stats.totalCategories,
      icon: "📂",
      color: "#f3e8ff"
    },
    {
      title: "Total Orders",
      count: stats.totalOrders,
      icon: "🛒",
      color: "#fef3c7"
    },
    {
      title: "Pending Orders",
      count: stats.pendingOrders,
      icon: "⏳",
      color: "#ffedd5"
    },
    {
      title: "Delivered Orders",
      count: stats.deliveredOrders,
      icon: "🚚",
      color: "#ccfbf1"
    }
  ];

  return (
    <div style={{
      padding: "20px",
      fontFamily: "Arial, sans-serif"
    }}>

      <h1>Admin Dashboard</h1>

      <h2>
        Welcome, {admin?.name || "Admin"}!
      </h2>

      

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "20px",
        marginTop: "30px"
      }}>

        {dashboardCards.map((card, index) => (
          <div
            key={index}
            style={{
              background: card.color,
              padding: "25px",
              borderRadius: "12px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
            }}
          >
            <div style={{
              fontSize: "30px",
              marginBottom: "10px"
            }}>
              {card.icon}
            </div>

            <h3 style={{
              fontSize: "16px",
              color: "#374151"
            }}>
              {card.title}
            </h3>

            <h1 style={{
              fontSize: "32px",
              margin: "10px 0",
              color: "#111827"
            }}>
              {card.count}
            </h1>
          </div>
        ))}

      </div>

    </div>
  );
}

export default AdminDashboard;
