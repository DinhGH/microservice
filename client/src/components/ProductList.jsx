import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

import ProductCard from "../components/ProductCard";

export default function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products");
        setProducts(res.data);
      } catch (err) {
        console.error("Lỗi khi fetch sản phẩm:", err);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div
      className="
        container
        mx-auto px-4 py-6
      "
    >
      <Link
        to="/admin"
        className="
          inline-block
          px-4 py-2
          text-white
          bg-blue-600
          rounded-lg
          hover:bg-blue-700
        "
      >
        Admin
      </Link>
      <h1
        className="
          mb-6
          text-2xl font-bold
        "
      >
        Danh sách sản phẩm
      </h1>
      {products.length === 0 ? (
        <p
          className="
            text-gray-500
          "
        >
          Chưa có sản phẩm nào
        </p>
      ) : (
        <div
          className="
            grid grid-cols-1
            gap-6
            sm:grid-cols-2
            md:grid-cols-3
            lg:grid-cols-4
          "
        >
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
