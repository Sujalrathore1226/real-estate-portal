import { useState } from "react";
import API from "../api";

export default function AddProperty() {
  const [form, setForm] = useState({
    title: "",
    type: "",
    price: "",
    location: "",
    area: "",
    bedrooms: "",
    bathrooms: "",
    description: "",
    imageUrl: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/properties", form);
      alert("Property Added Successfully");

      setForm({
        title: "",
        type: "",
        price: "",
        location: "",
        area: "",
        bedrooms: "",
        bathrooms: "",
        description: "",
        imageUrl: "",
      });
    } catch (err) {
  console.log("FULL ERROR:", err);
  console.log("RESPONSE:", err.response?.data);
  alert(JSON.stringify(err.response?.data));
}
  };

  return (
    <div>
      <h2>Add Property</h2>

      <form
        onSubmit={handleSubmit}
        style={{display: "grid",
          gap: "10px",
          maxWidth: "400px",
        }}
      >
        <input name="title" placeholder="Title" value={form.title} onChange={handleChange} />

        <input name="type" placeholder="Type" value={form.type} onChange={handleChange} />

        <input name="price" placeholder="Price" value={form.price} onChange={handleChange} />

        <input name="location" placeholder="Location" value={form.location} onChange={handleChange} />

        <input name="area" placeholder="Area" value={form.area} onChange={handleChange} />

        <input name="bedrooms" placeholder="Bedrooms" value={form.bedrooms} onChange={handleChange} />

        <input name="bathrooms" placeholder="Bathrooms" value={form.bathrooms} onChange={handleChange} />

        <input name="description" placeholder="Description" value={form.description} onChange={handleChange} />

        <input name="imageUrl" placeholder="Image URL" value={form.imageUrl} onChange={handleChange} /><button type="submit">Add Property</button>
      </form>
    </div>
  );
}