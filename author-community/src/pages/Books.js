import books from "../data/books.json";

export default function Books() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-4xl md:text-5xl font-bold mb-12 text-center text-[#F472B6]">
        My Books
      </h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {books.map((book, index) => (
          <div
            key={index}
            className="group rounded-xl shadow-md hover:shadow-xl transform hover:-translate-y-2 p-6 flex flex-col items-center text-center bg-gradient-to-br from-[#FFEDD5] to-[#FFF7ED] transition"
          >
            <img
              src={book.cover}
              alt={book.title}
              className="w-40 h-56 object-cover rounded-md mb-4 shadow-lg"
            />
            <h2 className="text-2xl font-semibold mb-2 text-[#F472B6] group-hover:text-[#FCD34D] transition">
              {book.title}
            </h2>
            <p className="text-gray-700 mb-4">{book.description}</p>
            <a
              href={book.buyLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-[#F472B6] to-[#FCD34D] px-4 py-2 rounded-lg text-white font-semibold hover:opacity-90 transition"
            >
              Buy Now
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
