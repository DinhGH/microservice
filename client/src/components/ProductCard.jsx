export default function ProductCard({ product }) {
  return (
    <div
      className="
        flex flex-col
        p-4
        bg-white
        rounded-2xl
        shadow-md
        hover:shadow-lg transition
      "
    >
      <img
        src={product.thumbnail || product.images?.[0]}
        alt={product.title}
        className="
          object-cover
          w-full h-48
          rounded-xl
        "
      />
      <h2
        className="
          mt-3
          text-lg font-semibold
        "
      >
        {product.title}
      </h2>
      <p
        className="
          text-gray-500 text-sm
          line-clamp-2
        "
      >
        {product.description}
      </p>
      <div
        className="
          flex
          mt-2
          justify-between items-center
        "
      >
        <span
          className="
            text-xl font-bold text-blue-600
          "
        >
          ${product.price}
        </span>
        <span
          className="
            text-sm text-gray-400
          "
        >
          ⭐ {product.rating || "N/A"}
        </span>
      </div>
    </div>
  );
}
