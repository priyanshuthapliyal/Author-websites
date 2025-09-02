import { useState } from "react";
import { Twitter, Instagram, Linkedin } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section className="max-w-3xl mx-auto px-6 py-16 bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] rounded-xl shadow-lg text-gray-900">
      <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center text-[#F472B6]">
        Contact Me
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-xl shadow-md">
        <div>
          <label className="block mb-2 font-semibold text-gray-700">Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F472B6]"
            required
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold text-gray-700">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F472B6]"
            required
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold text-gray-700">Message</label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows="5"
            className="w-full px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F472B6]"
            required
          ></textarea>
        </div>

        <button
          type="submit"
          className="bg-gradient-to-r from-[#F472B6] to-[#FCD34D] px-6 py-3 rounded-xl text-white font-semibold hover:opacity-90 transition"
        >
          Send Message
        </button>
      </form>

      {/* Social Links */}
      <div className="mt-10 flex flex-col items-center gap-4 text-gray-700">
        <p className="font-semibold">Or connect with me on:</p>
        <div className="flex gap-6 text-black">
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F472B6] transition transform hover:scale-110"
          >
            <Twitter size={28} />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F472B6] transition transform hover:scale-110"
          >
            <Instagram size={28} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F472B6] transition transform hover:scale-110"
          >
            <Linkedin size={28} />
          </a>
        </div>
      </div>
    </section>
  );
}
