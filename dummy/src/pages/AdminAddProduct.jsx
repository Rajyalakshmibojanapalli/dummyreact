import React, { useState } from "react";
import { useAddProductMutation } from "../features/products/productApiSlice";
import { useSelector } from "react-redux";

export default function AdminAddProduct() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
    category: "",
    stock: 0,
  });

  const [addProduct, { isLoading, error }] = useAddProductMutation();
  const token = useSelector((state) => state.auth.token);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addProduct(form).unwrap();
      alert("✅ Product added successfully!");
      setForm({ name: "", description: "", price: "", image: "", category: "", stock: 0 });
    } catch (err) {
      console.error("Failed to add product", err);
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-xl font-bold mb-4">Add New Product</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" placeholder="Name"
          value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border p-2 w-full"
        />
        <textarea placeholder="Description"
          value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="border p-2 w-full"
        />
        <input type="number" placeholder="Price"
          value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })}
          className="border p-2 w-full"
        />
        <input type="text" placeholder="Image URL"
          value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })}
          className="border p-2 w-full"
        />
        <input type="text" placeholder="Category"
          value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="border p-2 w-full"
        />
        <input type="number" placeholder="Stock"
          value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })}
          className="border p-2 w-full"
        />
        <button type="submit" disabled={isLoading} className="bg-blue-500 text-white px-4 py-2 rounded">
          {isLoading ? "Adding..." : "Add Product"}
        </button>
      </form>
      {error && <p className="text-red-500">❌ {error.data?.message}</p>}
    </div>
  );
}
