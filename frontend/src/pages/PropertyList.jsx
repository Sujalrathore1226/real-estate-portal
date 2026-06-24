import { useEffect, useState } from "react";
import API from "../api";
import { Link } from "react-router-dom";

export default function PropertyList() {
  const [properties, setProperties] = useState([]);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");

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
      fetchProperties();
    } catch (err) {
      console.log(err);
    }
  };

  const filteredProperties = properties.filter((p) => {
    const matchesLocation = p.location
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchesType =
      typeFilter === "" || p.type?.toLowerCase() === typeFilter.toLowerCase();

    return matchesLocation && matchesType;
  });

  return (
    <div>
      <div className="hero">
        <h1>Find Your Dream Property</h1>
        <p>Browse and manage real estate listings easily.</p>
      </div>

      <h2>Available Properties</h2>

      {/* SEARCH + FILTER */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px",
          flexWrap: "wrap",
        }}
      >
        <input
          type="text"
          placeholder="Search by Location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            flex: "1",
            minWidth: "200px",
          }}
        />

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          style={{
            padding: "10px",
            minWidth: "200px",
          }}
        >
          <option value="">All Types</option>
          <option value="Apartment">Apartment</option>
          <option value="Villa">Villa</option>
          <option value="Plot">Plot</option>
          <option value="Commercial">Commercial</option>
        </select>
      </div>

      <div className="property-grid">
        {filteredProperties.length === 0 ? (
          <p>No Properties Found</p>
        ) : (
          filteredProperties.map((p) => (
            <div className="property-card" key={p._id}>
              <h3>{p.title}</h3>

              <p>
                <strong>Location:</strong> {p.location}
              </p>

              <p>
                <strong>Price:</strong> ₹ {p.price}
              </p>

              <p>
                <strong>Type:</strong> {p.type}
              </p>

              <div className="btn-group">
                <Link to={`/property/${p._id}`}>
                  <button>View</button>
                </Link>

                <Link to={`/edit/${p._id}`}>
                  <button>Edit</button>
                </Link>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(p._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}