import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-black">SHABD</Link>
        <div className="space-x-6 hidden md:flex">
          <Link to="/" className="hover:text-gray-700">Home</Link>
          <Link to="/books" className="hover:text-gray-700">Books</Link>
          <Link to="/blog" className="hover:text-gray-700">Blog</Link>
          <Link to="/about" className="hover:text-gray-700">About</Link>
          <Link to="/contact" className="hover:text-gray-700">Contact</Link>
        </div>
      </div>
    </nav>
  );
}
