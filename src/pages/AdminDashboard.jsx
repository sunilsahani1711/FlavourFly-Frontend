import React, { useState, useEffect } from "react";
import styled from "styled-components";
import TextInput from "../components/TextInput";
import Button from "../components/Button";

const Container = styled.div`
  padding: 40px;
  max-width: 1000px;
  margin: auto;
`;

const Tabs = styled.div`
  display: flex;
  gap: 20px;
  margin-bottom: 30px;
`;

const Tab = styled.div`
  padding: 10px 20px;
  border-radius: 10px;
  background: ${({ active, theme }) => (active ? theme.primary : theme.card)};
  color: ${({ active, theme }) => (active ? "#fff" : theme.text_primary)};
  cursor: pointer;
  font-weight: 600;
`;

const Section = styled.div`
  margin-top: 20px;
`;

const Card = styled.div`
  padding: 16px;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 12px;
  background: ${({ theme }) => theme.card};
  margin-bottom: 16px;
`;

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("products");

  // Product states
  const [product, setProduct] = useState({ name: "", desc: "", category: "", price: "" });
  const [products, setProducts] = useState([]);

  // Outlet states
  const [outlet, setOutlet] = useState({ name: "", city: "", address: "", phone: "" });
  const [outlets, setOutlets] = useState([]);

  // Orders (mock)
  const [orders, setOrders] = useState([]);

  const [editProductIndex, setEditProductIndex] = useState(null);
  const [editOutletIndex, setEditOutletIndex] = useState(null);


  // Load from localStorage
  useEffect(() => {
    const storedProducts = JSON.parse(localStorage.getItem("AdminProducts")) || [];
    const storedOutlets = JSON.parse(localStorage.getItem("AdminOutlets")) || [];
    const storedOrders = JSON.parse(localStorage.getItem("AdminOrders")) || [
      { id: "ORD123", user: "user1@demo.com", items: 3, total: 499, status: "Delivered" },
    ];
    setProducts(storedProducts);
    setOutlets(storedOutlets);
    setOrders(storedOrders);
  }, []);

  // Add Product
  const handleAddProduct = () => {
    if (!product.name || !product.desc || !product.category || !product.price) {
      alert("Please fill all product fields");
      return;
    }

    const updatedProduct = {
      _id: editProductIndex !== null ? products[editProductIndex]._id : Math.random().toString(),
      name: product.name,
      desc: product.desc,
      category: [product.category],
      price: { org: Number(product.price), mrp: Number(product.price), off: 0 },
      img: "",
      availability: [],
    };

    const updated = [...products];
    if (editProductIndex !== null) {
      updated[editProductIndex] = updatedProduct;
      alert("Product updated");
    } else {
      updated.push(updatedProduct);
      alert("Product added");
    }

    setProducts(updated);
    localStorage.setItem("AdminProducts", JSON.stringify(updated));
    setProduct({ name: "", desc: "", category: "", price: "" });
    setEditProductIndex(null);
  };

  const handleDeleteProduct = (id) => {
    const updated = products.filter((p) => p._id !== id);
    setProducts(updated);
    localStorage.setItem("AdminProducts", JSON.stringify(updated));
  };


  // Add Outlet
  const handleAddOutlet = () => {
    if (!outlet.name || !outlet.city || !outlet.address || !outlet.phone) {
      alert("Please fill all outlet fields");
      return;
    }

    const updatedOutlet = {
      id: editOutletIndex !== null ? outlets[editOutletIndex].id : Math.random().toString(),
      ...outlet,
      img: "",
    };

    const updated = [...outlets];
    if (editOutletIndex !== null) {
      updated[editOutletIndex] = updatedOutlet;
      alert("Outlet updated");
    } else {
      updated.push(updatedOutlet);
      alert("Outlet added");
    }

    setOutlets(updated);
    localStorage.setItem("AdminOutlets", JSON.stringify(updated));
    setOutlet({ name: "", city: "", address: "", phone: "" });
    setEditOutletIndex(null);
  };


  const handleDeleteOutlet = (id) => {
    const updated = outlets.filter((o) => o.id !== id);
    setOutlets(updated);
    localStorage.setItem("AdminOutlets", JSON.stringify(updated));
  };

  return (
    <Container>
      <h2 style={{ marginBottom: "20px" }}>Admin Dashboard</h2>

      <Tabs>
        <Tab active={activeTab === "products"} onClick={() => setActiveTab("products")}>Add Product</Tab>
        <Tab active={activeTab === "orders"} onClick={() => setActiveTab("orders")}>View Orders</Tab>
        <Tab active={activeTab === "outlets"} onClick={() => setActiveTab("outlets")}>Manage Outlets</Tab>
      </Tabs>

      {/* Add Products */}
      {activeTab === "products" && (
        <Section>
          <h3>Add Product</h3>
          <TextInput label="Name" value={product.name} handleChange={(e) => setProduct({ ...product, name: e.target.value })} />
          <TextInput label="Description" value={product.desc} handleChange={(e) => setProduct({ ...product, desc: e.target.value })} />
          <TextInput label="Category" value={product.category} handleChange={(e) => setProduct({ ...product, category: e.target.value })} />
          <TextInput label="Price" type="number" value={product.price} handleChange={(e) => setProduct({ ...product, price: e.target.value })} />
          <Button text="Add Product" onClick={handleAddProduct} />
          <h4 style={{ marginTop: 30 }}>Current Products</h4>
          {products.map((p, i) => (
            <Card key={p._id}>
              <strong>{p.name}</strong> - ₹{p.price.mrp}
              <div>{p.desc}</div>
              <div>Category: {p.category.join(", ")}</div>
              <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
                <Button
                  text="Edit"
                  onClick={() => {
                    setProduct({
                      name: p.name,
                      desc: p.desc,
                      category: p.category[0] || "",
                      price: p.price.mrp,
                    });
                    setEditProductIndex(i);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                />
                <Button text="Delete" onClick={() => handleDeleteProduct(p._id)} />
              </div>
            </Card>
          ))}

        </Section>
      )}

      {/* View Orders */}
      {activeTab === "orders" && (
        <Section>
          <h3>Orders</h3>
          {orders.map((o) => (
            <Card key={o.id}>
              <div><strong>Order ID:</strong> {o.id}</div>
              <div><strong>User:</strong> {o.user}</div>
              <div><strong>Items:</strong> {o.items}</div>
              <div><strong>Total:</strong> ₹{o.total}</div>
              <div><strong>Status:</strong> {o.status}</div>
            </Card>
          ))}
        </Section>
      )}

      {/* Manage Outlets */}
      {activeTab === "outlets" && (
        <Section>
          <h3>Add Outlet</h3>
          <TextInput label="Outlet Name" value={outlet.name} handleChange={(e) => setOutlet({ ...outlet, name: e.target.value })} />
          <TextInput label="City" value={outlet.city} handleChange={(e) => setOutlet({ ...outlet, city: e.target.value })} />
          <TextInput label="Address" value={outlet.address} handleChange={(e) => setOutlet({ ...outlet, address: e.target.value })} />
          <TextInput label="Phone" value={outlet.phone} handleChange={(e) => setOutlet({ ...outlet, phone: e.target.value })} />
          <Button text="Add Outlet" onClick={handleAddOutlet} />

          <h4 style={{ marginTop: 30 }}>Existing Outlets</h4>
          {outlets.map((o, i) => (
            <Card key={o.id}>
              <strong>{o.name}</strong> - {o.city}
              <div>{o.address}</div>
              <div>{o.phone}</div>
              <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
                <Button
                  text="Edit"
                  onClick={() => {
                    setOutlet({ name: o.name, city: o.city, address: o.address, phone: o.phone });
                    setEditOutletIndex(i);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                />
                <Button text="Delete" onClick={() => handleDeleteOutlet(o.id)} />
              </div>
            </Card>
          ))}

        </Section>
      )}
    </Container>
  );
};

export default AdminDashboard;
