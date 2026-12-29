
function OrderSummary({ subtotal, deliveryCharge }) {
  const total = subtotal + deliveryCharge;

  const formatPrice = (price) =>
    `₹${Number(price || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-xl font-bold text-slate-900">
        Order Summary
      </h2>

      <div className="space-y-4">
        <div className="flex justify-between text-sm text-slate-600">
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>

        <div className="flex justify-between text-sm text-slate-600">
          <span>Delivery Charge</span>
          <span>
            {deliveryCharge === 0
              ? "Free"
              : formatPrice(deliveryCharge)}
          </span>
        </div>

        <div className="border-t border-dashed border-slate-300 pt-4">
          <div className="flex justify-between text-lg font-bold text-slate-900">
            <span>Grand Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderSummary;
