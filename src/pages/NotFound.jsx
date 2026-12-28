
function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">

      <h1 className="text-6xl font-bold text-purple-700">
        404
      </h1>

      <h2 className="text-2xl font-bold mt-4">
        Page Not Found
      </h2>

      <p className="text-gray-500 mt-2">
        Sorry, the page you are looking for does not exist.
      </p>

      <a
        href="/"
        className="bg-purple-700 text-white px-6 py-3 rounded-lg mt-6"
      >
        Back to Home
      </a>

    </div>
  );
}

export default NotFound;
