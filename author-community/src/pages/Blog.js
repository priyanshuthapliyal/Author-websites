import { Link } from "react-router-dom";
import blogs from "../data/blogs";

export default function Blog() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-4xl md:text-5xl font-bold mb-12 text-center text-[#F472B6]">
        All Blogs
      </h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map((post) => (
          <Link
            key={post.id}
            to={`/blog/${post.id}`}
            className="group block rounded-xl shadow-md hover:shadow-xl transform hover:-translate-y-2 overflow-hidden transition bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE]"
          >
            <img
              src={post.cover}
              alt={post.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h2 className="text-xl md:text-2xl font-semibold mb-2 text-black group-hover:text-[#F472B6] transition">
                {post.title}
              </h2>
              <p className="text-gray-500 mb-4">{post.date}</p>
              <span className="text-[#F472B6] font-semibold group-hover:underline transition">
                Read More →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
