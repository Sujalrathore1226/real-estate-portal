import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import PropertyList from "./pages/PropertyList";
import AddProperty from "./pages/AddProperty";
import PropertyDetails from "./pages/Propertydetails";
import EditProperty from "./pages/EditProperty";

import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <div>

        {/* NAVBAR */}
       <nav className="navbar">
  <h2>🏠 Real Estate Portal</h2>

  <div className="nav-links">
    <Link to="/">Home</Link>
    <Link to="/add">Add Property</Link>
  </div>
</nav>

        {/* ROUTES */}
        <div className="container" style={{ padding: "20px" }}>
          <Routes>
            <Route path="/" element={<PropertyList />} />
            <Route path="/add" element={<AddProperty />} />
            <Route path="/property/:id" element={<PropertyDetails />} />
            <Route path="/edit/:id" element={<EditProperty />} />
          </Routes>
        </div>

      </div>
    </BrowserRouter>
  );
}