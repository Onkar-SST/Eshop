
function MyOrders({ orders = [] }) {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-12">

      <div className="mx-auto max-w-6xl">

        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
            Your Purchases
          </p>

          <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">
            My Orders
          </h1>

          <p className="mt-2 text-slate-500">
            Track and manage your recent orders.
          </p>
        </div>

        {orders.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">

            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-blue-50 text-4xl">
              📦
            </div>

            <h2 className="text-2xl font-bold text-slate-900">
              No Orders Found
            </h2>

            <p className="mx-auto mt-3 max-w-md text-slate-500">
              You haven't placed any orders yet. Your purchases will
              appear here once you complete an order.
            </p>

          </div>
        ) : (
          <div className="space-y-5">

            {orders.map((order) => (
              <div
                key={order.order_id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >

                <div className="flex flex-wrap items-center justify-between gap-4">

                  <div>
                    <p className="text-sm text-slate-500">
                      Order ID
                    </p>

                    <h2 className="mt-1 font-bold text-slate-900">
                      {order.order_id}
                    </h2>
                  </div>

                  <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600">
                    {order.status}
                  </span>

                </div>

                <hr className="my-5 border-slate-100" />

                <div className="flex flex-wrap justify-between gap-4">

                  <div>
                    <p className="text-sm text-slate-500">
                      Order Date
                    </p>
                    <p className="mt-1 font-medium text-slate-800">
                      {order.created_at}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-slate-500">
                      Total Amount
                    </p>
                    <p className="mt-1 text-lg font-bold text-slate-900">
                      ₹{order.total_amount}
                    </p>
                  </div>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}

export default MyOrders;
