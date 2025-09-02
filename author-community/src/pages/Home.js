import { Link } from "react-router-dom";
import books from "../data/books.json";
import blogs from "../data/blogs";
import about from "../data/about.json";
import { FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

export default function Home() {
  const featuredBooks = books.slice(0, 3);
  const latestBlogs = blogs.slice(0, 2);

  return (
    <div className="bg-white text-gray-900">
      {/* Hero Section */}
      <section className="relative flex flex-col md:flex-row justify-center items-center min-h-[80vh] px-6 md:px-16 text-center md:text-left bg-gradient-to-r from-[#FDE68A] via-[#FCA5A5] to-[#F472B6]">
        <div className="md:w-1/2">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 text-white drop-shadow-lg">
            Welcome, I’m <span className="text-[#FFF]">{about.name}</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 drop-shadow-md">
            Author • Storyteller • Dreamer <br />
            Dive into my world of books and thoughts.
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <Link
              to="/books"
              className="bg-gradient-to-r from-[#F472B6] to-[#FCD34D] text-white px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition"
            >
              Explore Books
            </Link>
            <Link
              to="/blog"
              className="border-2 border-white text-white px-6 py-3 rounded-xl font-semibold hover:bg-white hover:text-[#F472B6] transition"
            >
              Read Blog
            </Link>
          </div>
        </div>
        <div className="md:w-1/2 mt-8 md:mt-0">
          <img
            src={about.photo}
            alt={about.name}
            className="w-72 h-72 md:w-96 md:h-96 object-cover rounded-full shadow-2xl mx-auto"
          />
        </div>
      </section>

      {/* Featured Books */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center text-[#F472B6]">Featured Books</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredBooks.map((book, i) => (
            <div
              key={i}
              className="group rounded-xl shadow-md hover:shadow-xl transform hover:-translate-y-2 p-6 text-center bg-gradient-to-br from-[#FFEDD5] to-[#FFF7ED] transition"
            >
              <img
                src={book.cover}
                alt={book.title}
                className="w-40 h-56 object-cover mx-auto mb-4 rounded"
              />
              <h3 className="text-xl font-semibold mb-2 text-[#F472B6] group-hover:text-[#FCD34D] transition">
                {book.title}
              </h3>
              <p className="text-gray-700 mb-4">{book.description}</p>
              <a
                href={book.buyLink}
                target="_blank"
                rel="noreferrer"
                className="text-[#F472B6] font-semibold hover:underline"
              >
                Buy Now →
              </a>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link
            to="/books"
            className="bg-gradient-to-r from-[#F472B6] to-[#FCD34D] text-white px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition"
          >
            View All Books
          </Link>
        </div>
      </section>

      {/* Latest Blogs */}
      <section className="max-w-6xl mx-auto px-6 py-16 border-t border-gray-200">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center text-[#F472B6]">Latest Blogs</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {latestBlogs.map((post) => (
            <Link
              to={`/blog/${post.id}`}
              key={post.id}
              className="group bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] border border-gray-200 rounded-xl p-6 shadow-md hover:shadow-xl transition-transform transform hover:-translate-y-2"
            >
              <h3 className="text-xl font-semibold mb-2 text-black group-hover:text-[#F472B6] transition">
                {post.title}
              </h3>
              <p className="text-gray-500 mb-4">{post.date} • 5 min read</p>
              <p className="text-gray-700 line-clamp-3">
                {post.summary || "Read the latest thoughts and insights."}
              </p>
            </Link>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            to="/blog"
            className="border border-[#F472B6] text-[#F472B6] px-6 py-3 rounded-xl hover:bg-gradient-to-r from-[#F472B6] to-[#FCD34D] hover:text-white transition"
          >
            View All Blogs
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-5xl mx-auto px-6 py-16 border-t border-gray-200 flex flex-col md:flex-row items-center gap-10 bg-gradient-to-tr from-[#E0F2FE] to-[#F0FDF4] rounded-xl shadow-lg">
        <img
          src={about.photo}
          alt={about.name}
          className="w-60 h-60 object-cover rounded-full shadow-2xl"
        />
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#F472B6]">About {about.name}</h2>
          <p className="text-gray-700 mb-4">{about.bio.substring(0, 250)}...</p>
          <div className="flex gap-4 mb-4">
            <a
              href={about.twitter}
              target="_blank"
              rel="noreferrer"
              className="text-[#1DA1F2] text-2xl hover:scale-110 transition"
            >
              <FaTwitter />
            </a>
            <a
              href={about.instagram}
              target="_blank"
              rel="noreferrer"
              className="text-[#E4405F] text-2xl hover:scale-110 transition"
            >
              <FaInstagram />
            </a>
            <a
              href={about.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-[#0A66C2] text-2xl hover:scale-110 transition"
            >
              <FaLinkedin />
            </a>
          </div>
          <Link to="/about" className="text-[#F472B6] font-semibold hover:underline">
            Read More →
          </Link>
        </div>
      </section>
    </div>
  );
}
