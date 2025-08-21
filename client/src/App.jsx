import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductList from "./components/ProductList.jsx";
import AdminAddProduct from "./admin/page.jsx";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/admin" element={<AdminAddProduct />} />
      </Routes>
    </Router>
  );
}
