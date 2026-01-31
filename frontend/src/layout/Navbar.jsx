import { Link } from "react-router-dom";
import { useState } from "react";


function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

      
        <Link to="/" className="text-2xl font-bold text-teal-600">
          Smart Medicine Locator
        </Link>

       
        <div className="hidden md:flex items-center gap-8 text-gray-800 font-medium">

          <Link to="/" className="hover:text-teal-600 transition">
            Home
          </Link>

          <Link to="/search" className="hover:text-teal-600 transition">
            Search
          </Link>

          
          <div className="relative">
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-2
                         hover:text-teal-600 transition
                         focus:outline-none"
            >
              <span>Features</span>
            
              <svg
                className={`w-4 h-4 transition-transform ${
                  open ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {open && (
              <div
                className="absolute right-0 mt-3 w-80
                           bg-white border border-gray-200
                           rounded-xl shadow-lg overflow-hidden"
              >
                <Link
                  to="/features/alternatives"
                  onClick={() => setOpen(false)}
                  className="block px-5 py-4 text-sm text-gray-800
                             hover:bg-teal-50 hover:text-teal-700
                             transition"
                >
                  <div className="font-semibold">
                    Alternative Medicine Recommendation
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    Find composition-based substitutes
                  </div>
                </Link>

                <div className="border-t border-gray-100" />

                <Link
                  to="/features/interactions"
                  onClick={() => setOpen(false)}
                  className="block px-5 py-4 text-sm text-gray-800
                            hover:bg-teal-50 hover:text-teal-700
                            transition"
                >
                  <div className="font-semibold">
                    Medicine Interaction Checker
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    Check if two medicines are safe to take together
                  </div>
                </Link>

              </div>
            )}
          </div>

         <Link to="/about" className="hover:text-teal-600 transition">
          About
        </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
