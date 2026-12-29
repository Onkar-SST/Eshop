import { useState } from "react";

function QuantityCounter({ stock, onQuantityChange }) {

  const [quantity, setQuantity] = useState(1);

  function increaseQuantity() {
  if (quantity < stock) {
    const newQuantity = quantity + 1;

    setQuantity(newQuantity);
    onQuantityChange(newQuantity);
  }
}

  function decreaseQuantity() {
  if (quantity > 1) {
    const newQuantity = quantity - 1;

    setQuantity(newQuantity);
    onQuantityChange(newQuantity);
  }
}
  return (
    <div className="flex items-center gap-4 mt-4">

      <button
        onClick={decreaseQuantity}
        disabled={quantity === 1 || stock === 0}
        className="bg-gray-200 px-4 py-2 rounded disabled:opacity-50"
      >
        -
      </button>

      <span className="font-bold text-lg">
        {quantity}
      </span>

      <button
        onClick={increaseQuantity}
        disabled={quantity >= stock || stock === 0}
        className="bg-gray-200 px-4 py-2 rounded disabled:opacity-50"
      >
        +
      </button>

    </div>
  );
}

export default QuantityCounter;