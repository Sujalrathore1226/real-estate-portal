import { useEffect, useState } from "react";
import API from "../api";
import { Link } from "react-router-dom";

export default function PropertyList() {
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      const res = await API.get("/properties");
      setProperties(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/properties/${id}`);
      fetchProperties(); // refresh list
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <h2>All Properties</h2>

      {properties.length === 0 ? (
        <p>No Properties Found</p>
      ) : (
        properties.map((p) => (
          <div
            key={p._id}
            style={{
              border: "1px solid gray",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <h3>{p.title}</h3>
            <p>📍 {p.location}</p>
            <p>₹ {p.price}</p>
            <p>Type: {p.propertyType}</p>

            <div style={{ marginTop: "10px" }}>
              <Link to={`/property/${p._id}`}>
                <button style={{ marginRight: "10px" }}>
                  View
                </button>
              </Link>

              <Link to={`/edit/${p._id}`}>
                <button style={{ marginRight: "10px" }}>
                  Edit
                </button>
              </Link>

              <button
                onClick={() => handleDelete(p._id)}
                style={{
                  background: "red",
                  color: "white",
                  border: "none",
                  padding: "5px 10px",
                  cursor: "pointer",
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}