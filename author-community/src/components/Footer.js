// src/components/BottomBar.js
import { Twitter, Instagram, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

export default function BottomBar() {
  return (
    <div className="bg-white border-t border-gray-200 py-4 flex flex-col md:flex-row justify-between items-center px-6">
      <Link to="/" className="text-lg font-bold text-black mb-2 md:mb-0">SHABD</Link>
      <div className="flex gap-4">
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-black hover:text-[#F04C23]">
          <Twitter size={20} />
        </a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-black hover:text-[#F04C23]">
          <Instagram size={20} />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-black hover:text-[#F04C23]">
          <Linkedin size={20} />
        </a>
      </div>
    </div>
  );
}
