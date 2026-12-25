
import { Link, useParams } from "react-router-dom";

function OrderSuccess() {
  const { id } = useParams();

  if (!id) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-xl font-bold">Order ID not found.</h2>
        <Link to="/cart" className="mt-4 inline-block text-blue-600">
          Return to Cart
        </Link>
      </div>
    );
  }

  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm md:p-12">

        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl text-green-600">
          ✓
        </div>

        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-green-600">
          Order Confirmed
        </p>

        <h1 className="text-3xl font-bold text-slate-900">
          Thank You for Your Order!
        </h1>

        <p className="mt-4 leading-7 text-slate-500">
          Your order has been successfully placed. We'll keep you updated
          about your order status.
        </p>

        <div className="my-8 rounded-xl bg-slate-50 p-5">
          <p className="text-sm text-slate-500">Your Order ID</p>
          <p className="mt-2 text-xl font-bold text-slate-900">{id}</p>
        </div>

        <Link
          to="/my-orders"
          className="inline-block w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          View My Orders
        </Link>

        <Link
          to="/"
          className="mt-4 inline-block text-sm font-medium text-blue-600 hover:underline"
        >
          Continue Shopping
        </Link>

      </div>
    </div>
  );
}

export default OrderSuccess;
