import { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import {
  getProductById,
  getProductReviews,
  getRelatedProducts,
} from "../services/productService";
import { useCartStore } from "../store/cartStore";
import { useToastStore } from "../store/toastStore";
import { useWishlistStore } from "../store/wishlistStore";
import { formatCurrency } from "../utils/formatters";
import ImageGallery from "../components/products/ImageGallery";
import ProductGrid from "../components/products/ProductGrid";
import QuantitySelector from "../components/products/QuantitySelector";
import ReviewSection from "../components/products/ReviewSection";
import VariantSelector from "../components/products/VariantSelector";
import ProductDetailsSkeleton from "../components/products/ProductDetailsSkeleton";
import Button from "../components/ui/Button";
import ErrorState from "../components/ui/ErrorState";
import NotFound from "./NotFound";

export default function ProductDetails() {
  const { id } = useParams();
  const { language, isArabic } = useLanguage();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState("M");
  const [color, setColor] = useState("Black");
  const addItem = useCartStore((store) => store.addItem);
  const toggleWishlist = useWishlistStore((store) => store.toggleWishlist);
  const isWishlisted = useWishlistStore((store) => store.ids.includes(id));
  const showToast = useToastStore((store) => store.addToast);

  const loadProduct = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [productData, relatedData, reviewData] = await Promise.all([
        getProductById(id),
        getRelatedProducts(id),
        getProductReviews(id),
      ]);
      setProduct(productData);
      setRelatedProducts(relatedData);
      setReviews(reviewData);
      setLoading(false);
    } catch {
      setError("We couldn't load this product. Please try again.");
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadProduct();
  }, [loadProduct]);

  const productName = product
    ? isArabic
      ? product.nameAr
      : product.name
    : "Product";

  useDocumentMeta({
    title: `${productName} — Souq`,
    description: product?.description ?? "Explore this Souq product.",
  });

  if (loading) return <ProductDetailsSkeleton />;
  if (error) {
    return (
      <div className="container-page py-16">
        <ErrorState message={error} onRetry={loadProduct} />
      </div>
    );
  }
  if (!product) return <NotFound />;

  function addToCart() {
    addItem(
      { ...product, variant: { size, color } },
      quantity,
    );
    showToast(`${productName} added to your cart.`);
  }

  function toggleProductWishlist() {
    toggleWishlist(id);
    showToast(
      isWishlisted
        ? `${productName} removed from wishlist.`
        : `${productName} saved.`,
    );
  }

  return (
    <section className="container-page py-10 sm:py-14">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <ImageGallery
          images={product.gallery}
          alt={productName}
        />

        <div>
          <p className="text-xs font-black uppercase tracking-[0.24em] text-brand-600">
            {product.category}
          </p>
          <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            {productName}
          </h1>
          <div className="mt-4 flex items-center gap-3">
            <span
              className="text-accent"
              aria-label={`${product.rating} stars`}
            >
              ★
            </span>
            <span className="font-bold text-slate-900 dark:text-white">
              {product.rating}
            </span>
            <span className="text-sm text-slate-400">
              {product.reviews} reviews
            </span>
          </div>
          <div className="mt-6 flex items-baseline gap-3">
            <p className="text-3xl font-black text-slate-900 dark:text-white">
              {formatCurrency(product.price, language)}
            </p>
            {product.oldPrice && (
              <p className="text-sm text-slate-400 line-through">
                {formatCurrency(
                  product.oldPrice,
                  language,
                )}
              </p>
            )}
          </div>
          <p className="mt-6 max-w-xl leading-7 text-slate-600 dark:text-slate-300">
            {product.description}
          </p>

          <div className="mt-8">
            <VariantSelector
              selectedSize={size}
              selectedColor={color}
              onSizeChange={setSize}
              onColorChange={setColor}
            />
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <QuantitySelector quantity={quantity} onChange={setQuantity} />
            <Button onClick={addToCart} className="flex-1">
              Add to cart
            </Button>
            <Button
              variant="outline"
              onClick={toggleProductWishlist}
              aria-pressed={isWishlisted}
            >
              {isWishlisted ? "Saved" : "Save"}
            </Button>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3 border-t border-slate-200 pt-6 text-center text-xs font-semibold text-slate-500 dark:border-slate-800">
            <p>Free delivery over $100</p>
            <p>30-day returns</p>
            <p>Secure checkout</p>
          </div>
        </div>
      </div>

      <ReviewSection
        reviews={reviews}
        rating={product.rating}
      />

      {relatedProducts.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-8 text-3xl font-black text-slate-900 dark:text-white">
            You may also like
          </h2>
          <ProductGrid products={relatedProducts} />
        </section>
      )}
    </section>
  );
}
