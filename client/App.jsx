import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "../Pages/Home.jsx";
import ItemCreate from "../Pages/ItemCreate";
import ItemEdit from "../Pages/ItemEdit";
import ItemDetail from "../Pages/ItemDetail";

export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: "1rem", borderBottom: "1px solid #ccc" }}>
        <Link to="/">Home</Link> | <Link to="/create">Add Item</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<ItemCreate />} />
        <Route path="/items/:id" element={<ItemDetail />} />
        <Route path="/items/:id/edit" element={<ItemEdit />} />
      </Routes>
    </BrowserRouter>
  );
}
