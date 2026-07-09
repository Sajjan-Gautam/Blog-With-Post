import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="min-h-screen flex items-center mx-auto bg-[#F4EDE2] px-4">
      <div className="bg-white rounded-2xl shadow-lg p-10 text-center max-w-md w-full">
        <h1 className="text-5xl font-bold text-[#A68A51]">404</h1>

        <h2 className="mt-4 text-2xl font-semibold text-stone-900">
          Page Not Found
        </h2>

        <p className="mt-3 text-stone-600">
          Sorry, the page you're looking for doesn't exist or may have been
          moved.
        </p>

        <Link
          to="/"
          className="inline-block mt-8 px-6 py-3 rounded-2xl font-semibold bg-[#A68A51] text-white shadow-md transition-all duration-200 hover:bg-[#917743] hover:-translate-y-1 hover:shadow-[0_10px_20px_-5px_rgba(66,53,43,0.2),0_4px_6px_-2px_rgba(66,53,43,0.1)]"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}

export default NotFound;