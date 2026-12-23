import { useState } from "react";
import { Link } from "react-router-dom";
import CheckoutSteps from "../components/checkout/CheckoutSteps";
import PaymentForm from "../components/checkout/PaymentForm";
import ReviewStep from "../components/checkout/ReviewStep";
import ShippingForm from "../components/checkout/ShippingForm";
import CartSummary from "../components/cart/CartSummary";
import Button from "../components/ui/Button";
import EmptyState from "../components/ui/EmptyState";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { useLanguage } from "../context/LanguageContext";
import { placeOrder } from "../services/orderService";
import { useCartStore } from "../store/cartStore";
import { formatCurrency } from "../utils/formatters";

const emptyShipping = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  postalCode: "",
};
const emptyPayment = {
  cardholder: "",
  cardNumber: "",
  expiry: "",
  cvc: "",
};

export default function Checkout() {
  const { language } = useLanguage();
  const items = useCartStore((state) => state.items);
  const subtotal = useCartStore((state) => state.getSubtotal());
  const clearCart = useCartStore((state) => state.clearCart);
  const [step, setStep] = useState(0);
  const [shipping, setShipping] = useState(emptyShipping);
  const [payment, setPayment] = useState(emptyPayment);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [order, setOrder] = useState(null);
  const [orderError, setOrderError] = useState("");

  useDocumentMeta({
    title: "Checkout — Souq",
    description: "Complete your Souq order with our secure mock checkout.",
  });

  const shippingCost = subtotal >= 100 ? 0 : 12;
  const total = subtotal + shippingCost;
  const formattedTotal = formatCurrency(total, language);

  function validateShippingDetails() {
    const nextErrors = {};
    Object.entries(shipping).forEach(([key, value]) => {
      if (!value.trim()) nextErrors[key] = "This field is required.";
    });
    if (shipping.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shipping.email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function validatePaymentDetails() {
    const nextErrors = {};
    if (!payment.cardholder.trim()) nextErrors.cardholder = "Required.";
    if (!/^\d{16}$/.test(payment.cardNumber.replace(/\s/g, ""))) {
      nextErrors.cardNumber = "Enter 16 digits.";
    }
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(payment.expiry)) {
      nextErrors.expiry = "Use MM/YY.";
    }
    if (!/^\d{3}$/.test(payment.cvc)) nextErrors.cvc = "Enter 3 digits.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function goToNextStep() {
    if (step === 0 && validateShippingDetails()) setStep(1);
    if (step === 1 && validatePaymentDetails()) setStep(2);
  }

  function updateShipping(fieldName, value) {
    setShipping((current) => ({
      ...current,
      [fieldName]: value,
    }));
  }

  function updatePayment(fieldName, value) {
    setPayment((current) => ({
      ...current,
      [fieldName]: value,
    }));
  }

  async function submitOrder() {
    setIsSubmitting(true);
    setOrderError("");
    try {
      const result = await placeOrder({
        shipping,
        payment,
        items,
        total,
      });
      setOrder(result);
      clearCart();
    } catch {
      setOrderError("Payment could not be completed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (items.length === 0 && !order) {
    return (
      <section className="container-page py-16">
        <EmptyState
          title="Nothing to check out"
          description="Your cart is empty."
        />
        <Link
          to="/products"
          className="mt-5 inline-block text-sm font-bold text-brand-700"
        >
          Continue shopping
        </Link>
      </section>
    );
  }

  if (order) {
    return (
      <section className="container-page grid min-h-[70vh] place-items-center py-16 text-center">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.2em] text-brand-600">
            Order confirmed
          </p>
          <h1 className="mt-4 text-4xl font-black text-slate-900 dark:text-white">
            Thank you, {shipping.fullName}.
          </h1>
          <p className="mt-4 text-slate-500">
            Your mock order <strong>{order.id}</strong> has been placed.
          </p>
          <Link to="/products" className="mt-8 inline-block">
            <Button>Continue shopping</Button>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container-page py-10 sm:py-14">
      <h1 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white">
        Checkout
      </h1>
      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
        <div>
          <CheckoutSteps currentStep={step} />
          {step === 0 && (
            <ShippingForm
              values={shipping}
              errors={errors}
              onChange={updateShipping}
            />
          )}
          {step === 1 && (
            <PaymentForm
              values={payment}
              errors={errors}
              onChange={updatePayment}
            />
          )}
          {step === 2 && (
            <ReviewStep
              shipping={shipping}
              payment={payment}
              total={formattedTotal}
            />
          )}
          {orderError && (
            <p role="alert" className="mt-4 text-sm font-bold text-red-600">
              {orderError}
            </p>
          )}
          <div className="mt-8 flex justify-between gap-4">
            {step > 0 && (
              <Button variant="outline" onClick={() => setStep(step - 1)}>
                Back
              </Button>
            )}
            {step < 2 ? (
              <Button onClick={goToNextStep}>Continue</Button>
            ) : (
              <Button onClick={submitOrder} disabled={isSubmitting}>
                {isSubmitting ? "Processing..." : "Place mock order"}
              </Button>
            )}
          </div>
        </div>
        <CartSummary subtotal={subtotal} checkout />
      </div>
    </section>
  );
}
