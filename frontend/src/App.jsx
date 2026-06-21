import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import PropertyList from "./pages/PropertyList";
import AddProperty from "./pages/AddProperty";
import PropertyDetails from "./pages/PropertyDetails";
import EditProperty from "./pages/EditProperty";

function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: "20px" }}>
        <h1>Real Estate Portal</h1>

        {/* NAVBAR */}
        <nav style={{ marginBottom: "20px" }}>
          <Link to="/">Home</Link> |{" "}
          <Link to="/add">Add Property</Link>
        </nav>

        {/* ROUTES */}
        <Routes>
          <Route path="/" element={<PropertyList />} />
          <Route path="/add" element={<AddProperty />} />
          <Route path="/property/:id" element={<PropertyDetails />} />
          <Route path="/edit/:id" element={<EditProperty />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;