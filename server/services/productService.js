const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const createProduct = async (data) => {
  return prisma.product.create({
    data,
    include: { dimensions: true, reviews: true, meta: true },
  });
};

const getAllProducts = async () => {
  return prisma.product.findMany({
    include: { dimensions: true, reviews: true, meta: true },
    orderBy: { id: "desc" },
  });
};

const getProductById = async (id) => {
  return prisma.product.findUnique({
    where: { id },
    include: { dimensions: true, reviews: true, meta: true },
  });
};

module.exports = { createProduct, getAllProducts, getProductById };
