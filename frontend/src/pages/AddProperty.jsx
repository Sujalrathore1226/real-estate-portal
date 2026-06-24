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

    if (!form.title.trim()) {
      return alert("Title is required");
    }

    if (!form.type.trim()) {
      return alert("Property Type is required");
    }

    if (!form.location.trim()) {
      return alert("Location is required");
    }

    if (!form.price || Number(form.price) <= 0) {
      return alert("Price must be greater than 0");
    }

    if (!form.area || Number(form.area) <= 0) {
      return alert("Area must be greater than 0");
    }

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
    }
    catch (err) {
  console.log("ERROR:", err);
  console.log("RESPONSE DATA:", err.response?.data);

  alert(
    JSON.stringify(err.response?.data) ||
    err.message ||
    "Unknown error"
  );
}
  };

  return (
    <div>
      <h2>Add Property</h2>

      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: "600px",
          margin: "auto",
          display: "grid",
          gap: "12px",
        }}
      >
        <input
          name="title"
          placeholder="Property Title"
          value={form.title}
          onChange={handleChange}
        />

        <input
          name="type"
          placeholder="Property Type"
          value={form.type}
          onChange={handleChange}
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
        />

        <input
          name="location"
          placeholder="Location"
          value={form.location}
          onChange={handleChange}
        />

        <input
          type="number"
          name="area"
          placeholder="Area (sq ft)"
          value={form.area}
          onChange={handleChange}
        />

        <input
          type="number"
          name="bedrooms"
          placeholder="Bedrooms"
          value={form.bedrooms}
          onChange={handleChange}
        />

        <input
          type="number"
          name="bathrooms"
          placeholder="Bathrooms"
          value={form.bathrooms}
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          rows="4"
        />

        <input
          name="imageUrl"
          placeholder="Image URL"
          value={form.imageUrl}
          onChange={handleChange}
        />

        <button type="submit">Add Property</button>
      </form>
    </div>
  );
}