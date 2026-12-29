
import { useState, useEffect } from "react";

function AdminOrders() {
  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem("orders");

    return savedOrders
      ? JSON.parse(savedOrders)
      : [
          {
            id: 1001,
            customer: "Rahul Sharma",
            product: "Laptop",
            total: 55000,
            date: "2026-12-20",
            status: "Pending"
          },
          {
            id: 1002,
            customer: "Priya Patel",
            product: "Headphones",
            total: 2500,
            date: "2026-12-21",
            status: "Processing"
          },
          {
            id: 1003,
            customer: "Amit Kumar",
            product: "Smart Watch",
            total: 4500,
            date: "2026-12-22",
            status: "Shipped"
          },
          {
            id: 1004,
            customer: "Raj ",
            product: "Shoes",
            total: 5000,
            date: "2026-12-25",
            status: "Delivered"
          }
        ];
  });

  useEffect(() => {
  localStorage.setItem("orders", JSON.stringify(orders));

  window.dispatchEvent(new Event("ordersUpdated"));
  }, [orders]);


  const handleStatusChange = (id, newStatus) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === id
          ? { ...order, status: newStatus }
          : order
      )
    );
  };

  return (
    <div className="admin-orders">
      <h2>Order Management</h2>

      <table>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Product</th>
            <th>Total</th>
            <th>Order Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {orders.length > 0 ? (
            orders.map((order) => (
              <tr key={order.id}>
                <td>#{order.id}</td>
                <td>{order.customer}</td>
                <td>{order.product}</td>
                <td>₹{order.total.toLocaleString("en-IN")}</td>
                <td>{order.date}</td>

                <td>
                  <select
                    value={order.status}
                    onChange={(e) =>
                      handleStatusChange(order.id, e.target.value)
                    }
                  >
                    <option value="Pending">Pending</option>
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">No orders found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AdminOrders;
