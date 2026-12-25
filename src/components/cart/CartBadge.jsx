function CartBadge({ count = 0 }) {
  return (
    <span className="relative inline-flex items-center">
      <span className="text-lg font-medium">
        Cart
      </span>

      {count > 0 && (
        <span className="ml-2 rounded-full bg-red-500 px-2 py-1 text-xs text-white">
          {count}
        </span>
      )}
    </span>
  );
}

export default CartBadge;