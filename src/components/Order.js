
import React, { useState, useEffect } from "react";

function Orders() {
    const [orders, setOrders] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("orders")) || [];
        } catch {
            return [];
        }
    });

    const [form, setForm] = useState({
        orderId: "",
        customerId: "",
        productId: "",
        status: "Pending"
    });

    const [editId, setEditId] = useState(null);

    // Save orders in browser
    useEffect(() => {
        localStorage.setItem("orders", JSON.stringify(orders));
    }, [orders]);

    // Handle input changes
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // Add / Update Order
    const handleSubmit = (e) => {
        e.preventDefault();

        const orderData = {
            orderId: Number(form.orderId),
            customerId: Number(form.customerId),
            productId: Number(form.productId),
            status: form.status
        };

        if (editId === null) {
            if (orders.some(o => o.orderId === orderData.orderId)) {
                alert("Order ID already exists!");
                return;
            }

            setOrders([...orders, orderData]);
            alert("Order added successfully!");
        } else {
            setOrders(orders.map(o =>
                o.orderId === editId ? orderData : o
            ));

            alert("Order updated successfully!");
        }

        clearForm();
    };

    // Edit Order
    const handleEdit = (order) => {
        setForm({
            orderId: order.orderId,
            customerId: order.customerId,
            productId: order.productId,
            status: order.status
        });

        setEditId(order.orderId);
    };

    // Delete Order
    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this order?")) {
            setOrders(orders.filter(o => o.orderId !== id));
            alert("Order deleted successfully!");
        }
    };

    // Clear Form
    const clearForm = () => {
        setForm({
            orderId: "",
            customerId: "",
            productId: "",
            status: "Pending"
        });

        setEditId(null);
    };

    return (
        <div>
            <h2>Order Management</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="number"
                    name="orderId"
                    placeholder="Order ID"
                    value={form.orderId}
                    onChange={handleChange}
                    required
                    disabled={editId !== null}
                />

                <input
                    type="number"
                    name="customerId"
                    placeholder="Customer ID"
                    value={form.customerId}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="productId"
                    placeholder="Product ID"
                    value={form.productId}
                    onChange={handleChange}
                    required
                />

                <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                >
                    <option value="Pending">Pending</option>
                    <option value="Processing">Processing</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                </select>

                <button type="submit">
                    {editId !== null ? "Update Order" : "Add Order"}
                </button>

                {editId !== null && (
                    <button type="button" onClick={clearForm}>
                        Cancel
                    </button>
                )}
            </form>

            <h3>Order List</h3>

            <table>
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Customer ID</th>
                        <th>Product ID</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {orders.map((order) => (
                        <tr key={order.orderId}>
                            <td>{order.orderId}</td>
                            <td>{order.customerId}</td>
                            <td>{order.productId}</td>
                            <td>{order.status}</td>
                            <td>
                                <button onClick={() => handleEdit(order)}>
                                    Edit
                                </button>

                                <button onClick={() => handleDelete(order.orderId)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}

                    {orders.length === 0 && (
                        <tr>
                            <td colSpan="5">No orders found</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default Orders;
