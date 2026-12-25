
function CartSummary({ subtotal, deliveryCharge }) {
  const total = subtotal + deliveryCharge;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

      <h2 className="mb-6 text-xl font-bold text-slate-900">
        Price Details
      </h2>

      <div className="space-y-4">

        <div className="flex justify-between text-sm text-slate-600">
          <span>Subtotal</span>
          <span>₹{subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between text-sm text-slate-600">
          <span>Delivery Charge</span>
          <span>
            {deliveryCharge === 0
              ? "Free"
              : `₹${deliveryCharge.toFixed(2)}`}
          </span>
        </div>

        <div className="border-t border-dashed border-slate-300 pt-4">
          <div className="flex justify-between text-lg font-bold text-slate-900">
            <span>Grand Total</span>
            <span>₹{total.toFixed(2)}</span>
          </div>
        </div>

      </div>

      <p className="mt-5 text-xs text-slate-500">
        Delivery charges are calculated according to the order.
      </p>

    </div>
  );
}

export default CartSummary;
