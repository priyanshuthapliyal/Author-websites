import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

<article className="max-w-3xl mx-auto px-6 py-12 text-black">
  {/* Blog Title */}
  <h1 className="text-[#F04C23]">{blog.title}</h1>

  {/* Date */}
  <p className="text-gray-600 mb-6">{blog.date}</p>

  {/* Markdown Content */}
  <ReactMarkdown
    remarkPlugins={[remarkGfm]}
    components={{
      h1: ({node, ...props}) => <h1 className="text-3xl font-bold mt-6 mb-4" {...props} />,
      h2: ({node, ...props}) => <h2 className="text-2xl font-semibold mt-6 mb-3" {...props} />,
      h3: ({node, ...props}) => <h3 className="text-xl font-semibold mt-4 mb-2" {...props} />,
      p: ({node, ...props}) => <p className="text-black mb-4" {...props} />,
      a: ({node, ...props}) => <a className="text-[#F04C23] hover:underline" {...props} />,
      li: ({node, ...props}) => <li className="ml-6 list-disc text-black" {...props} />,
    }}
  >
    {content}
  </ReactMarkdown>
</article>
