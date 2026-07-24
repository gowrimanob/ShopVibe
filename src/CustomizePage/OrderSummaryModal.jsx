import React from "react";
import "./OrderSummaryModal.css";

export default function OrderSummaryModal({
  step,
  product,
  customerInfo,
  selectedLines,
  quantity,
  total,
  errorMsg,
  orderId,
  onConfirm,
  onClose,
  onRetry,
}) {
  return (
    <div className="order-modal-overlay" onClick={onClose}>
      <div className="order-modal" onClick={(e) => e.stopPropagation()}>
        {step === "review" && (
          <>
            <span className="order-modal-eyebrow">ORDER SUMMARY</span>
            <h2>Confirm Your Customization</h2>

            <div className="order-modal-product">
              <img src={product.image} alt={product.title} />
              <div>
                <h3>{product.title}</h3>
                <p>Qty: {quantity}</p>
              </div>
            </div>

            <div className="order-modal-section">
              <h4>Customer Details</h4>
              <p>{customerInfo.name}</p>
              <p>{customerInfo.email}</p>
              <p>{customerInfo.phone}</p>
              <p>{customerInfo.address}</p>
            </div>

            <div className="order-modal-section">
              <h4>Customization</h4>
              {selectedLines.length === 0 ? (
                <p className="muted">No add-ons selected — base product only.</p>
              ) : (
                <ul className="order-modal-list">
                  {selectedLines.map((line) => (
                    <li key={line.label}>
                      <span>{line.label}: <strong>{line.value}</strong></span>
                      <span>{line.cost > 0 ? `+₹${line.cost}` : "Free"}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="order-modal-total">
              <span>Total Amount</span>
              <span>₹{total}</span>
            </div>

            <div className="order-modal-actions">
              <button className="btn-secondary" onClick={onClose}>
                Edit Order
              </button>
              <button className="btn-primary" onClick={onConfirm}>
                Confirm & Submit Order
              </button>
            </div>
          </>
        )}

        {step === "sending" && (
          <div className="order-modal-status">
            <div className="spinner"></div>
            <p>Sending your order to our team...</p>
          </div>
        )}

        {step === "success" && (
          <div className="order-modal-status success">
            <div className="success-check">✓</div>
            <h2>Thank You For Ordering!</h2>
            <p>
              Your customized <strong>{product.title}</strong> order has been
              received. Our team will reach out at{" "}
              <strong>{customerInfo.email}</strong> shortly to confirm the
              details.
            </p>
            {orderId && <p className="order-id">Order Ref: {orderId}</p>}
            <button className="btn-primary" onClick={onClose}>
              Close
            </button>
          </div>
        )}

        {step === "error" && (
          <div className="order-modal-status">
            <div className="error-icon">!</div>
            <h2>Something Went Wrong</h2>
            <p>{errorMsg || "We couldn't submit your order. Please try again."}</p>
            <div className="order-modal-actions">
              <button className="btn-secondary" onClick={onClose}>
                Close
              </button>
              <button className="btn-primary" onClick={onRetry}>
                Try Again
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
