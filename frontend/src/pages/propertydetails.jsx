import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api";

export default function PropertyDetails() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const res = await API.get(`/properties/${id}`);

        console.log("API RESPONSE:", res.data);
        console.log("IMAGE URL:", res.data.imageUrl);

        setProperty(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchProperty();
  }, [id]);

  if (!property) {
    return <h2>Loading...</h2>;
  }

  return (
    <div style={{ padding: "20px", maxWidth: "900px", margin: "auto" }}>
      
      <h2>IMAGE TEST</h2>

      <p>
        <strong>Image URL:</strong> {property.imageUrl}
      </p>

      <img
        src={property.imageUrl}
        alt={property.title}
        onLoad={() => console.log("IMAGE LOADED")}
        onError={() => console.log("IMAGE FAILED")}
        style={{
          width: "500px",
          height: "300px",
          border: "5px solid red",
          objectFit: "cover",
          display: "block",
          marginBottom: "20px",
        }}
      />

      <h1>{property.title}</h1>

      <p>
        <strong>Price:</strong> ₹ {property.price}
      </p>

      <p>
        <strong>Location:</strong> {property.location}
      </p>

      <p>
        <strong>Type:</strong> {property.type}
      </p>

      <p>
        <strong>Area:</strong> {property.area} sq ft
      </p>

      <p>
        <strong>Bedrooms:</strong> {property.bedrooms}
      </p>

      <p>
        <strong>Bathrooms:</strong> {property.bathrooms}
      </p>

      <p>
        <strong>Description:</strong> {property.description}
      </p>
    </div>
  );
}