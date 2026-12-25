
import QuantityStepper from "./QuantityStepper";


function CartItem({
  product,
  onIncrease,
  onDecrease,
  onRemove,
}) {
  return (
    <div className="flex flex-col gap-4 border-b border-slate-100 py-5 sm:flex-row sm:items-center">

      {/* Product Image */}
      <img
        src={product.image}
        alt={product.name}
        className="h-24 w-24 rounded-xl bg-slate-100 object-cover"
      />

      {/* Product Details */}
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-slate-900">
          {product.name}
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          {product.category}
        </p>

        <p className="mt-2 font-semibold text-slate-800">
          ₹{product.price}
        </p>
      </div>

      {/* Quantity Controls */}
      <QuantityStepper
        quantity={product.quantity}
        onIncrease={onIncrease}
        onDecrease={onDecrease}
      />

      {/* Item Total and Remove */}
      <div className="text-right">
        <p className="font-bold text-slate-900">
          ₹{product.price * product.quantity}
        </p>

        <button
          type="button"
          onClick={onRemove}
          className="mt-2 text-sm font-medium text-red-500 hover:text-red-700"
        >
          Remove
        </button>
      </div>

    </div>
  );
}

export default CartItem;
