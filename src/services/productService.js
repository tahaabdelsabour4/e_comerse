import { categories, products } from "../data/products";
import { reviews } from "../data/reviews";

const wait = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

export async function getProducts() {
  await wait(550);
  return [...products];
}

export async function getCategories() {
  await wait(350);
  return [...categories];
}

export async function getFeaturedProducts() {
  await wait(500);
  return products.filter((product) => product.badge === "Bestseller");
}

export async function getNewProducts() {
  await wait(500);
  return products.filter((product) => product.isNew);
}

export async function getProductById(id) {
  await wait(450);
  const foundProduct = products.find((product) => product.id === id);
  if (!foundProduct) return null;

  return {
    ...foundProduct,
    gallery: [
      foundProduct.image,
      `${foundProduct.image}&sat=-12`,
      `${foundProduct.image}&crop=faces`,
    ],
  };
}

export async function getRelatedProducts(id) {
  await wait(400);
  const foundProduct = products.find((product) => product.id === id);
  if (!foundProduct) return [];
  return products
    .filter(
      (product) =>
        product.id !== id && product.category === foundProduct.category,
    )
    .slice(0, 4);
}

export async function getProductReviews(id) {
  await wait(350);
  return reviews[id] ?? reviews.default;
}
