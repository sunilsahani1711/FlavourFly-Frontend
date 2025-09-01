import React, { useEffect, useState } from "react";
import styled from "styled-components";
import TextInput from "../components/TextInput";
import Button from "../components/Button";
import { useSelector } from "react-redux";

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

const StatusButton = styled.button`
  padding: 6px 12px;
  background: ${({ active }) => (active ? "green" : "gray")};
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
`;

const VendorDashboard = () => {
  const [activeTab, setActiveTab] = useState("products");
  const [vendorProducts, setVendorProducts] = useState([]);
  const [vendorOrders, setVendorOrders] = useState([]);
  const [vendorOutletForm, setVendorOutletForm] = useState({ name: "", city: "", address: "", phone: "" });
  const [vendorOutletSaved, setVendorOutletSaved] = useState({ name: "", city: "", address: "", phone: "" });
  const [product, setProduct] = useState({ name: "", desc: "", category: "", price: "" });
  const [editIndex, setEditIndex] = useState(null);

  const { currentUser } = useSelector((state) => state.user);
  const outletKey = `VendorOutlet-${currentUser?.username}`;
  const productKey = `VendorProducts-${currentUser?.username}`;
  const orderKey = `VendorOrders-${currentUser?.username}`;

  useEffect(() => {
    const savedOutlet = JSON.parse(localStorage.getItem(outletKey)) || {
      name: "",
      city: "",
      address: "",
      phone: "",
    };
    const savedProducts = JSON.parse(localStorage.getItem(productKey)) || [];
    const savedOrders = JSON.parse(localStorage.getItem(orderKey)) || [
      {
        id: "OUTLET-ORD-101",
        user: "user1@demo.com",
        items: 2,
        total: 399,
        status: "Pending",
        date: "2025-07-30",
      },
    ];

    setVendorOutletSaved(savedOutlet);
    setVendorProducts(savedProducts);
    setVendorOrders(savedOrders);
  }, [outletKey, productKey, orderKey]);

  const handleAddProduct = () => {
    if (!product.name || !product.desc || !product.category || !product.price) {
      alert("Please fill all product fields");
      return;
    }

    const newProduct = {
      _id: editIndex !== null ? vendorProducts[editIndex]._id : Math.random().toString(),
      name: product.name,
      desc: product.desc,
      category: [product.category],
      price: { org: Number(product.price), mrp: Number(product.price), off: 0 },
      img: "",
      outlet: vendorOutletSaved.name,
      available: true,
    };

    const updated = [...vendorProducts];
    if (editIndex !== null) {
      updated[editIndex] = newProduct;
      alert("Product updated");
    } else {
      updated.push(newProduct);
      alert("Product added");
    }

    setVendorProducts(updated);
    localStorage.setItem(productKey, JSON.stringify(updated));
    setProduct({ name: "", desc: "", category: "", price: "" });
    setEditIndex(null);
  };

  const handleDeleteProduct = (id) => {
    const updated = vendorProducts.filter((p) => p._id !== id);
    setVendorProducts(updated);
    localStorage.setItem(productKey, JSON.stringify(updated));
  };

  const toggleStatus = (index) => {
    const updated = [...vendorProducts];
    updated[index].available = !updated[index].available;
    setVendorProducts(updated);
    localStorage.setItem(productKey, JSON.stringify(updated));
  };

  const handleUpdateOutlet = () => {
    if (!vendorOutletForm.name || !vendorOutletForm.city || !vendorOutletForm.address || !vendorOutletForm.phone) {
      alert("Please fill all outlet fields");
      return;
    }

    localStorage.setItem(outletKey, JSON.stringify(vendorOutletForm));
    alert("Outlet info saved");

    setVendorOutletSaved(vendorOutletForm);
    setVendorOutletForm({ name: "", city: "", address: "", phone: "" }); // Clear form
  };

  const handleOrderStatusChange = (index) => {
    const updated = [...vendorOrders];
    updated[index].status =
      updated[index].status === "Pending"
        ? "Preparing"
        : updated[index].status === "Preparing"
        ? "Delivered"
        : "Pending";
    setVendorOrders(updated);
    localStorage.setItem(orderKey, JSON.stringify(updated));
  };

  return (
    <Container>
      <h2 style={{ marginBottom: "20px" }}>Vendor Dashboard</h2>

      <Tabs>
        <Tab active={activeTab === "products"} onClick={() => setActiveTab("products")}>My Products</Tab>
        <Tab active={activeTab === "orders"} onClick={() => setActiveTab("orders")}>My Orders</Tab>
        <Tab active={activeTab === "outlet"} onClick={() => setActiveTab("outlet")}>My Outlet</Tab>
      </Tabs>

      {/* Products */}
      {activeTab === "products" && (
        <Section>
          <h3>{editIndex !== null ? "Edit" : "Add"} Product</h3>
          <TextInput label="Name" value={product.name} handleChange={(e) => setProduct({ ...product, name: e.target.value })} />
          <TextInput label="Description" value={product.desc} handleChange={(e) => setProduct({ ...product, desc: e.target.value })} />
          <TextInput label="Category" value={product.category} handleChange={(e) => setProduct({ ...product, category: e.target.value })} />
          <TextInput label="Price" type="number" value={product.price} handleChange={(e) => setProduct({ ...product, price: e.target.value })} />
          <Button text={editIndex !== null ? "Save Changes" : "Add Product"} onClick={handleAddProduct} />

          <h4 style={{ marginTop: 30 }}>Your Products</h4>
          {vendorProducts.map((p, i) => (
            <Card key={p._id}>
              <strong>{p.name}</strong> - ₹{p.price.mrp}
              <div>{p.desc}</div>
              <div>Category: {p.category.join(", ")}</div>
              <div>Outlet: {p.outlet}</div>
              <div><strong>Stock:</strong> {p.available ? "Available" : "Unavailable"}</div>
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
                    setEditIndex(i);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                />
                <Button text="Delete" onClick={() => handleDeleteProduct(p._id)} />
                <StatusButton active={p.available} onClick={() => toggleStatus(i)}>
                  {p.available ? "Set Unavailable" : "Set Available"}
                </StatusButton>
              </div>
            </Card>
          ))}
        </Section>
      )}

      {/* Orders */}
      {activeTab === "orders" && (
        <Section>
          <h3>Orders from Your Outlet</h3>
          {vendorOrders.map((o, i) => (
            <Card key={o.id}>
              <div><strong>Order ID:</strong> {o.id}</div>
              <div><strong>User:</strong> {o.user}</div>
              <div><strong>Items:</strong> {o.items}</div>
              <div><strong>Total:</strong> ₹{o.total}</div>
              <div><strong>Status:</strong> {o.status}</div>
              <div><strong>Date:</strong> {o.date}</div>
              <Button text="Change Status" onClick={() => handleOrderStatusChange(i)} />
            </Card>
          ))}
        </Section>
      )}

      {/* Outlet Info */}
      {activeTab === "outlet" && (
        <>
          <Section>
            <h3>My Outlet Info</h3>
            <TextInput label="Outlet Name" value={vendorOutletForm.name} handleChange={(e) => setVendorOutletForm({ ...vendorOutletForm, name: e.target.value })} />
            <TextInput label="City" value={vendorOutletForm.city} handleChange={(e) => setVendorOutletForm({ ...vendorOutletForm, city: e.target.value })} />
            <TextInput label="Address" value={vendorOutletForm.address} handleChange={(e) => setVendorOutletForm({ ...vendorOutletForm, address: e.target.value })} />
            <TextInput label="Phone" value={vendorOutletForm.phone} handleChange={(e) => setVendorOutletForm({ ...vendorOutletForm, phone: e.target.value })} />
            <Button text="Save Outlet Info" onClick={handleUpdateOutlet} />
          </Section>

          <h4 style={{ marginTop: 30 }}>Saved Outlet Info</h4>
          <Card>
            <div><strong>Name:</strong> {vendorOutletSaved.name}</div>
            <div><strong>City:</strong> {vendorOutletSaved.city}</div>
            <div><strong>Address:</strong> {vendorOutletSaved.address}</div>
            <div><strong>Phone:</strong> {vendorOutletSaved.phone}</div>
          </Card>
        </>
      )}
    </Container>
  );
};

export default VendorDashboard;
