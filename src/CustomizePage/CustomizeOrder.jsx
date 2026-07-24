import React, { useMemo, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import emailjs from "@emailjs/browser";
import customizeCatalog from "./customizeCatalog";
import { useAuth } from "../context/AuthContext";
import OrderSummaryModal from "./OrderSummaryModal";
import "./CustomizeOrder.css";

export default function CustomizeOrder() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const product = useMemo(
    () => customizeCatalog.find((p) => p.slug === slug),
    [slug]
  );

  const [customerInfo, setCustomerInfo] = useState({
    name: user?.username || "",
    email: user?.email || "",
    phone: "",
    address: "",
  });

  const [enabledOptions, setEnabledOptions] = useState({});
  const [optionValues, setOptionValues] = useState({});
  const [quantity, setQuantity] = useState(1);
  const [formError, setFormError] = useState("");

  const [modalStep, setModalStep] = useState(null); // null | review | sending | success | error
  const [errorMsg, setErrorMsg] = useState("");
  const [orderId, setOrderId] = useState("");

  if (!product) {
    return (
      <div className="order-not-found">
        <h2>We couldn't find that product.</h2>
        <Link to="/Customize">← Back to Customize</Link>
      </div>
    );
  }

  const toggleOption = (key) => {
    setEnabledOptions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const updateOptionValue = (key, value) => {
    setOptionValues((prev) => ({ ...prev, [key]: value }));
  };

  const selectedLines = product.options
    .filter((opt) => enabledOptions[opt.key])
    .map((opt) => ({
      label: opt.label,
      value: optionValues[opt.key] || "—",
      cost: opt.cost,
    }));

  const optionsTotal = product.options.reduce(
    (sum, opt) => sum + (enabledOptions[opt.key] ? opt.cost : 0),
    0
  );
  const total = (product.basePrice + optionsTotal) * quantity;

  const handleCustomerChange = (e) => {
    setCustomerInfo({ ...customerInfo, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!customerInfo.name.trim() || !customerInfo.email.trim() || !customerInfo.phone.trim() || !customerInfo.address.trim()) {
      return "Please fill in all your contact details so our team can reach you.";
    }
    for (const opt of product.options) {
      if (opt.required && !enabledOptions[opt.key]) {
        return `"${opt.label}" is required for this product.`;
      }
      if (enabledOptions[opt.key] && opt.type === "text" && !optionValues[opt.key]?.trim()) {
        return `Please fill in a value for "${opt.label}".`;
      }
      if (enabledOptions[opt.key] && opt.type === "file" && !optionValues[opt.key]) {
        return `Please choose a file for "${opt.label}".`;
      }
    }
    return "";
  };

  const handleReview = (e) => {
    e.preventDefault();
    const error = validate();
    if (error) {
      setFormError(error);
      return;
    }
    setFormError("");
    setModalStep("review");
  };

  const handleConfirmOrder = async () => {
    setModalStep("sending");

    const newOrderId = `SV-${Date.now().toString().slice(-8)}`;
    setOrderId(newOrderId);

    const customizationSummary =
      selectedLines.length === 0
        ? "Base product only, no add-ons selected."
        : selectedLines
            .map((line) => `${line.label}: ${line.value} (${line.cost > 0 ? `+₹${line.cost}` : "Free"})`)
            .join("\n");

    const templateParams = {
      order_id: newOrderId,
      product_name: product.title,
      quantity,
      base_price: product.basePrice,
      total_price: total,
      customer_name: customerInfo.name,
      customer_email: customerInfo.email,
      customer_phone: customerInfo.phone,
      customer_address: customerInfo.address,
      customization_details: customizationSummary,
      // Generic fields too, in case the EmailJS template uses these names
      user_name: customerInfo.name,
      user_email: customerInfo.email,
      subject: `New Customize Order — ${product.title} (${newOrderId})`,
      message: `Product: ${product.title}\nQuantity: ${quantity}\n\nCustomer: ${customerInfo.name}\nEmail: ${customerInfo.email}\nPhone: ${customerInfo.phone}\nAddress: ${customerInfo.address}\n\nCustomization:\n${customizationSummary}\n\nTotal: ₹${total}`,
    };

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      setModalStep("success");
    } catch (err) {
      console.error(err);
      setErrorMsg("We couldn't send your order right now. Please check your connection and try again.");
      setModalStep("error");
    }
  };

  const handleCloseModal = () => {
    if (modalStep === "success") {
      // Reset the form and send them back to browse more gifts
      setEnabledOptions({});
      setOptionValues({});
      setQuantity(1);
      setModalStep(null);
      navigate("/Customize");
      return;
    }
    setModalStep(null);
  };

  return (
    <div className="customize-order-page">
      <div className="customize-order-hero">
        <span className="customize-order-eyebrow">CUSTOMIZE YOUR GIFT</span>
        <h1>{product.title}</h1>
        <p>{product.subtitle}</p>
      </div>

      <div className="customize-order-layout">
        <div className="customize-order-preview">
          <img src={product.image} alt={product.title} />
          <div className="preview-price">
            <span>Base Price</span>
            <strong>₹{product.basePrice}</strong>
          </div>
        </div>

        <form className="customize-order-form" onSubmit={handleReview}>
          <h2>Personalize This Piece</h2>

          {product.options.map((opt) => (
            <div className="option-block" key={opt.key}>
              <label className="option-toggle">
                <input
                  type="checkbox"
                  checked={!!enabledOptions[opt.key]}
                  onChange={() => toggleOption(opt.key)}
                />
                <span>
                  {opt.label}
                  {opt.required && <em> (required)</em>}
                </span>
                <span className="option-cost">
                  {opt.cost > 0 ? `+₹${opt.cost}` : "Free"}
                </span>
              </label>

              {enabledOptions[opt.key] && (
                <div className="option-input">
                  {opt.type === "text" ? (
                    <input
                      type="text"
                      placeholder={opt.placeholder}
                      maxLength={opt.maxLength}
                      value={optionValues[opt.key] || ""}
                      onChange={(e) => updateOptionValue(opt.key, e.target.value)}
                    />
                  ) : (
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        updateOptionValue(opt.key, e.target.files?.[0]?.name || "")
                      }
                    />
                  )}
                </div>
              )}
            </div>
          ))}

          <div className="quantity-row">
            <label>Quantity</label>
            <div className="quantity-stepper">
              <button type="button" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>−</button>
              <span>{quantity}</span>
              <button type="button" onClick={() => setQuantity((q) => Math.min(10, q + 1))}>+</button>
            </div>
          </div>

          <h2 className="section-divider">Your Details</h2>

          <div className="form-grid">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={customerInfo.name}
              onChange={handleCustomerChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={customerInfo.email}
              onChange={handleCustomerChange}
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={customerInfo.phone}
              onChange={handleCustomerChange}
              required
            />
            <textarea
              name="address"
              placeholder="Delivery Address"
              rows="3"
              value={customerInfo.address}
              onChange={handleCustomerChange}
              required
            />
          </div>

          {formError && <div className="form-error">{formError}</div>}

          <div className="order-total-bar">
            <span>Total</span>
            <strong>₹{total}</strong>
          </div>

          <button type="submit" className="review-order-btn">
            Review &amp; Place Order
          </button>
        </form>
      </div>

      {modalStep && (
        <OrderSummaryModal
          step={modalStep}
          product={product}
          customerInfo={customerInfo}
          selectedLines={selectedLines}
          quantity={quantity}
          total={total}
          errorMsg={errorMsg}
          orderId={orderId}
          onConfirm={handleConfirmOrder}
          onClose={handleCloseModal}
          onRetry={handleConfirmOrder}
        />
      )}
    </div>
  );
}
