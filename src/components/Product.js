
import React, { useState, useEffect } from "react";

function Products() {
    const [products, setProducts] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("products")) || [];
        } catch {
            return [];
        }
    });

    const [form, setForm] = useState({
        productId: "",
        productName: "",
        category: "",
        price: ""
    });

    const [editId, setEditId] = useState(null);

    // Save products in browser
    useEffect(() => {
        localStorage.setItem("products", JSON.stringify(products));
    }, [products]);

    // Handle input changes
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // Add / Update Product
    const handleSubmit = (e) => {
        e.preventDefault();

        const productData = {
            ...form,
            productId: Number(form.productId),
            price: Number(form.price)
        };

        if (productData.price <= 0) {
            alert("Enter a valid price!");
            return;
        }

        if (editId === null) {
            if (products.some(p => p.productId === productData.productId)) {
                alert("Product ID already exists!");
                return;
            }

            setProducts([...products, productData]);
            alert("Product added successfully!");
        } else {
            setProducts(products.map(p =>
                p.productId === editId ? productData : p
            ));

            alert("Product updated successfully!");
        }

        clearForm();
    };

    // Edit Product
    const editProduct = (product) => {
        setForm({
            productId: product.productId,
            productName: product.productName,
            category: product.category,
            price: product.price
        });

        setEditId(product.productId);
    };

    // Patch Product Price
    const patchProduct = (id) => {
        const newPrice = prompt("Enter new price:");

        if (
            newPrice === null ||
            newPrice.trim() === "" ||
            Number(newPrice) <= 0 ||
            !Number.isFinite(Number(newPrice))
        ) {
            return;
        }

        setProducts(products.map(p =>
            p.productId === id
                ? { ...p, price: Number(newPrice) }
                : p
        ));

        alert("Price updated successfully!");
    };

    // Delete Product
    const removeProduct = (id) => {
        if (window.confirm("Are you sure you want to delete?")) {
            setProducts(products.filter(p => p.productId !== id));
            alert("Product deleted successfully!");
        }
    };

    // Clear Form
    const clearForm = () => {
        setForm({
            productId: "",
            productName: "",
            category: "",
            price: ""
        });

        setEditId(null);
    };

    return (
        <div className="section">
            <h2>Product Management</h2>

            <form className="form" onSubmit={handleSubmit}>
                <input
                    type="number"
                    name="productId"
                    placeholder="Product ID"
                    value={form.productId}
                    onChange={handleChange}
                    required
                    disabled={editId !== null}
                />

                <input
                    type="text"
                    name="productName"
                    placeholder="Product Name"
                    value={form.productName}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="category"
                    placeholder="Category"
                    value={form.category}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="price"
                    placeholder="Price"
                    value={form.price}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    {editId === null ? "Add Product" : "Update Product"}
                </button>

                {editId !== null && (
                    <button type="button" onClick={clearForm}>
                        Cancel
                    </button>
                )}
            </form>

            <h3>Product List</h3>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Product Name</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {products.map((product) => (
                        <tr key={product.productId}>
                            <td>{product.productId}</td>
                            <td>{product.productName}</td>
                            <td>{product.category}</td>
                            <td>{product.price}</td>
                            <td>
                                <button onClick={() => editProduct(product)}>
                                    Edit
                                </button>

                                <button onClick={() => patchProduct(product.productId)}>
                                    Patch
                                </button>

                                <button onClick={() => removeProduct(product.productId)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}

                    {products.length === 0 && (
                        <tr>
                            <td colSpan="5">No products found</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default Products;
