import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import blogs from "../data/blogs";

export default function SingleBlog() {
  const { id } = useParams();
  const blog = blogs.find((b) => b.id === parseInt(id));
  const [content, setContent] = useState("");

  useEffect(() => {
    if (blog) {
      fetch(blog.file)
        .then((res) => res.text())
        .then((text) => setContent(text));
    }
  }, [blog]);

  if (!blog)
    return (
      <p className="text-center mt-12 text-[#F472B6] font-semibold text-lg">
        Blog not found
      </p>
    );

  return (
    <article className="max-w-3xl mx-auto px-6 py-12 bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] rounded-xl shadow-lg">
      <h1 className="text-4xl md:text-5xl font-bold mb-4 text-[#F472B6]">
        {blog.title}
      </h1>
      <p className="text-gray-500 mb-8">{blog.date}</p>

      {/* Wrap ReactMarkdown in a div for styling */}
      <div className="prose prose-lg max-w-full text-gray-800">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
      </div>
    </article>
  );
}
