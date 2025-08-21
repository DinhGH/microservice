import React, { useState } from "react";
import axios from "axios";

export default function AdminAddProduct() {
  const [simple, setSimple] = useState({
    title: "",
    description: "",
    category: "",
    price: "",
    discountPercentage: "",
    rating: "",
    stock: "",
    brand: "",
    sku: "",
    weight: "",
    warrantyInformation: "",
    shippingInformation: "",
    availabilityStatus: "In Stock",
    returnPolicy: "",
    minimumOrderQuantity: "",
    thumbnailUrlText: "", // nếu muốn dùng URL thay vì upload file
    tagsText: "beauty, mascara", // nhập chuỗi, sẽ convert -> ["beauty","mascara"]
  });

  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [imageFiles, setImageFiles] = useState([]); // multiple

  // optional: dimensions, meta, reviews
  const [dimensions, setDimensions] = useState({
    width: "",
    height: "",
    depth: "",
  });
  const [meta, setMeta] = useState({
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    barcode: "",
    qrCode: "",
  });
  //   const [reviews, setReviews] = useState([
  //     // { rating: 5, comment: "Great!", date: new Date().toISOString(), reviewerName: "A", reviewerEmail: "a@a.com" }
  //   ]);

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const fd = new FormData();

      // các trường đơn
      Object.entries(simple).forEach(([k, v]) => {
        if (k !== "tagsText" && k !== "thumbnailUrlText") fd.append(k, v);
      });

      // ảnh thumbnail: ưu tiên file, nếu không có file sẽ dùng URL text
      if (thumbnailFile) {
        fd.append("thumbnail", thumbnailFile);
      } else if (simple.thumbnailUrlText) {
        fd.append("thumbnail", simple.thumbnailUrlText); // backend sẽ nhận trong body và không upload Cloudinary
      }

      // images: cho phép upload nhiều file +/hoặc pass JSON URL
      if (imageFiles?.length) {
        Array.from(imageFiles).forEach((file) => fd.append("images", file));
      }
      // Nếu bạn có sẵn URL images (mảng), ví dụ muốn thêm cùng lúc:
      // fd.append("images", JSON.stringify(["https://.../img1.webp","https://.../img2.webp"]));

      // tags (chuỗi -> mảng)
      const tags = simple.tagsText
        ? simple.tagsText
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
        : [];
      fd.append("tags", JSON.stringify(tags));

      // dimensions
      if (dimensions.width && dimensions.height && dimensions.depth) {
        fd.append(
          "dimensions",
          JSON.stringify({
            width: Number(dimensions.width),
            height: Number(dimensions.height),
            depth: Number(dimensions.depth),
          }),
        );
      }

      // meta
      if (meta.barcode || meta.qrCode) {
        fd.append("meta", JSON.stringify(meta));
      }

      // reviews
      //   if (reviews.length) {
      //     fd.append("reviews", JSON.stringify(reviews));
      //   }

      const res = await axios.post("http://localhost:5000/api/products", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("✅ Thêm thành công!");
      console.log(res.data);
    } catch (err) {
      console.error(err);
      alert("❌ Lỗi thêm sản phẩm");
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      style={{ maxWidth: 800, margin: "40px auto", display: "grid", gap: 12 }}
    >
      <h2>Admin: Thêm sản phẩm</h2>

      <input
        placeholder="Title"
        value={simple.title}
        onChange={(e) => setSimple({ ...simple, title: e.target.value })}
      />
      <textarea
        placeholder="Description"
        value={simple.description}
        onChange={(e) => setSimple({ ...simple, description: e.target.value })}
      />
      <input
        placeholder="Category"
        value={simple.category}
        onChange={(e) => setSimple({ ...simple, category: e.target.value })}
      />
      <input
        type="number"
        placeholder="Price"
        value={simple.price}
        onChange={(e) => setSimple({ ...simple, price: e.target.value })}
      />
      <input
        type="number"
        step="0.01"
        placeholder="Discount %"
        value={simple.discountPercentage}
        onChange={(e) =>
          setSimple({ ...simple, discountPercentage: e.target.value })
        }
      />
      <input
        type="number"
        step="0.01"
        placeholder="Rating"
        value={simple.rating}
        onChange={(e) => setSimple({ ...simple, rating: e.target.value })}
      />
      <input
        type="number"
        placeholder="Stock"
        value={simple.stock}
        onChange={(e) => setSimple({ ...simple, stock: e.target.value })}
      />
      <input
        placeholder="Brand"
        value={simple.brand}
        onChange={(e) => setSimple({ ...simple, brand: e.target.value })}
      />
      <input
        placeholder="SKU"
        value={simple.sku}
        onChange={(e) => setSimple({ ...simple, sku: e.target.value })}
      />
      <input
        type="number"
        placeholder="Weight"
        value={simple.weight}
        onChange={(e) => setSimple({ ...simple, weight: e.target.value })}
      />
      <input
        placeholder="Warranty info"
        value={simple.warrantyInformation}
        onChange={(e) =>
          setSimple({ ...simple, warrantyInformation: e.target.value })
        }
      />
      <input
        placeholder="Shipping info"
        value={simple.shippingInformation}
        onChange={(e) =>
          setSimple({ ...simple, shippingInformation: e.target.value })
        }
      />
      <input
        placeholder="Availability"
        value={simple.availabilityStatus}
        onChange={(e) =>
          setSimple({ ...simple, availabilityStatus: e.target.value })
        }
      />
      <input
        placeholder="Return policy"
        value={simple.returnPolicy}
        onChange={(e) => setSimple({ ...simple, returnPolicy: e.target.value })}
      />
      <input
        type="number"
        placeholder="Minimum order qty"
        value={simple.minimumOrderQuantity}
        onChange={(e) =>
          setSimple({ ...simple, minimumOrderQuantity: e.target.value })
        }
      />

      <label>Tags (phân tách bởi dấu phẩy)</label>
      <input
        placeholder="beauty, mascara"
        value={simple.tagsText}
        onChange={(e) => setSimple({ ...simple, tagsText: e.target.value })}
      />

      <label>Thumbnail file (hoặc điền URL bên dưới)</label>
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setThumbnailFile(e.target.files[0] || null)}
      />
      <input
        placeholder="(optional) Thumbnail URL"
        value={simple.thumbnailUrlText}
        onChange={(e) =>
          setSimple({ ...simple, thumbnailUrlText: e.target.value })
        }
      />

      <label>Images (chọn nhiều)</label>
      <input
        type="file"
        accept="image/*"
        multiple
        onChange={(e) => setImageFiles(e.target.files)}
      />

      <fieldset style={{ padding: 12 }}>
        <legend>Dimensions</legend>
        <input
          type="number"
          step="0.01"
          placeholder="width"
          value={dimensions.width}
          onChange={(e) =>
            setDimensions({ ...dimensions, width: e.target.value })
          }
        />
        <input
          type="number"
          step="0.01"
          placeholder="height"
          value={dimensions.height}
          onChange={(e) =>
            setDimensions({ ...dimensions, height: e.target.value })
          }
        />
        <input
          type="number"
          step="0.01"
          placeholder="depth"
          value={dimensions.depth}
          onChange={(e) =>
            setDimensions({ ...dimensions, depth: e.target.value })
          }
        />
      </fieldset>

      <fieldset style={{ padding: 12 }}>
        <legend>Meta</legend>
        <input
          placeholder="barcode"
          value={meta.barcode}
          onChange={(e) => setMeta({ ...meta, barcode: e.target.value })}
        />
        <input
          placeholder="qrCode URL"
          value={meta.qrCode}
          onChange={(e) => setMeta({ ...meta, qrCode: e.target.value })}
        />
      </fieldset>

      <button type="submit">Thêm sản phẩm</button>
    </form>
  );
}
