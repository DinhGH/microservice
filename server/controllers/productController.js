const { streamUpload } = require("../middlewares/cloudinary");
const {
  createProduct,
  getAllProducts,
  getProductById,
} = require("../services/productService");

// parse JSON an toàn
const safeParse = (str) => {
  if (!str) return undefined;
  try {
    return JSON.parse(str);
  } catch {
    return undefined;
  }
};

exports.addProduct = async (req, res) => {
  try {
    // Upload thumbnail
    let thumbnailUrl = req.body.thumbnail || null;
    if (req.files?.thumbnail?.[0]) {
      thumbnailUrl = await streamUpload(req.files.thumbnail[0].buffer);
    }

    // Upload images
    let imageUrls = [];
    const imagesJson = safeParse(req.body.images);
    if (Array.isArray(imagesJson)) imageUrls.push(...imagesJson);

    if (req.files?.images?.length) {
      const uploads = await Promise.all(
        req.files.images.map((f) => streamUpload(f.buffer))
      );
      imageUrls.push(...uploads);
    }

    // Chuẩn bị dữ liệu
    const productData = {
      title: req.body.title,
      description: req.body.description,
      category: req.body.category,
      price: parseFloat(req.body.price),
      discountPercentage: req.body.discountPercentage
        ? parseFloat(req.body.discountPercentage)
        : null,
      rating: req.body.rating ? parseFloat(req.body.rating) : null,
      stock: parseInt(req.body.stock),
      brand: req.body.brand || null,
      sku: req.body.sku || null,
      weight: req.body.weight ? parseInt(req.body.weight) : null,
      warrantyInformation: req.body.warrantyInformation || null,
      shippingInformation: req.body.shippingInformation || null,
      availabilityStatus: req.body.availabilityStatus || null,
      returnPolicy: req.body.returnPolicy || null,
      minimumOrderQuantity: req.body.minimumOrderQuantity
        ? parseInt(req.body.minimumOrderQuantity)
        : null,
      thumbnail: thumbnailUrl,
      tags: safeParse(req.body.tags),
      images: imageUrls.length ? imageUrls : undefined,
      dimensions: safeParse(req.body.dimensions)
        ? { create: safeParse(req.body.dimensions) }
        : undefined,
      reviews: Array.isArray(safeParse(req.body.reviews))
        ? { create: safeParse(req.body.reviews) }
        : undefined,
      meta: safeParse(req.body.meta)
        ? { create: safeParse(req.body.meta) }
        : undefined,
    };

    const product = await createProduct(productData);
    res.json(product);
  } catch (err) {
    res
      .status(500)
      .json({ error: "Lỗi khi thêm sản phẩm", detail: err.message });
  }
};

exports.getProducts = async (_req, res) => {
  const products = await getAllProducts();
  res.json(products);
};

exports.getProduct = async (req, res) => {
  const product = await getProductById(Number(req.params.id));
  if (!product)
    return res.status(404).json({ error: "Không tìm thấy sản phẩm" });
  res.json(product);
};
