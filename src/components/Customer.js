
import React, { useState, useEffect } from "react";

function Customers() {
    const [customers, setCustomers] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("customers")) || [];
        } catch {
            return [];
        }
    });

    const [form, setForm] = useState({
        customerId: "",
        name: "",
        email: "",
        city: ""
    });

    const [editId, setEditId] = useState(null);

    // Save customers in browser
    useEffect(() => {
        localStorage.setItem("customers", JSON.stringify(customers));
    }, [customers]);

    // Handle input changes
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // Add / Update Customer
    const handleSubmit = (e) => {
        e.preventDefault();

        const customerData = {
            ...form,
            customerId: Number(form.customerId)
        };

        if (editId === null) {
            if (customers.some(c => c.customerId === customerData.customerId)) {
                alert("Customer ID already exists!");
                return;
            }

            setCustomers([...customers, customerData]);
            alert("Customer added successfully!");
        } else {
            setCustomers(customers.map(c =>
                c.customerId === editId ? customerData : c
            ));

            alert("Customer updated successfully!");
        }

        clearForm();
    };

    // Edit Customer
    const editCustomer = (customer) => {
        setForm({
            customerId: customer.customerId,
            name: customer.name,
            email: customer.email,
            city: customer.city
        });

        setEditId(customer.customerId);
    };

    // Patch Customer City
    const patchCustomer = (id) => {
        const newCity = prompt("Enter new city:");

        if (!newCity || newCity.trim() === "") return;

        setCustomers(customers.map(c =>
            c.customerId === id
                ? { ...c, city: newCity.trim() }
                : c
        ));

        alert("City updated successfully!");
    };

    // Delete Customer
    const removeCustomer = (id) => {
        if (window.confirm("Are you sure you want to delete?")) {
            setCustomers(customers.filter(c => c.customerId !== id));
            alert("Customer deleted successfully!");
        }
    };

    // Clear Form
    const clearForm = () => {
        setForm({
            customerId: "",
            name: "",
            email: "",
            city: ""
        });

        setEditId(null);
    };

    return (
        <div className="section">
            <h2>Customer Management</h2>

            <form className="form" onSubmit={handleSubmit}>
                <input
                    type="number"
                    name="customerId"
                    placeholder="Customer ID"
                    value={form.customerId}
                    onChange={handleChange}
                    required
                    disabled={editId !== null}
                />

                <input
                    type="text"
                    name="name"
                    placeholder="Customer Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={form.city}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    {editId === null ? "Add Customer" : "Update Customer"}
                </button>

                {editId !== null && (
                    <button type="button" onClick={clearForm}>
                        Cancel
                    </button>
                )}
            </form>

            <h3>Customer List</h3>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>City</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {customers.map((customer) => (
                        <tr key={customer.customerId}>
                            <td>{customer.customerId}</td>
                            <td>{customer.name}</td>
                            <td>{customer.email}</td>
                            <td>{customer.city}</td>
                            <td>
                                <button onClick={() => editCustomer(customer)}>
                                    Edit
                                </button>

                                <button onClick={() => patchCustomer(customer.customerId)}>
                                    Patch
                                </button>

                                <button onClick={() => removeCustomer(customer.customerId)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}

                    {customers.length === 0 && (
                        <tr>
                            <td colSpan="5">No customers found</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default Customers;
