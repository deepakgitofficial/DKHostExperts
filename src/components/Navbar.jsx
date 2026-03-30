import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Server } from "lucide-react";
import logo from "../assets/images/logo.png"
import LogoDark from "../assets/images/logo2.png"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Hosting", path: "/hosting" },
    { name: "Reviews", path: "/reviews" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" }
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
        }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group">

            <span className={`text-xl font-bold tracking-tight ${isScrolled ? "text-slate-900" : "text-slate-900 md:text-white"}`}>
              <img src={isScrolled ? LogoDark : logo} alt="" style={{ width: "130px", height: "auto" }} />
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-blue-600 ${location.pathname === link.path
                  ? "text-blue-600"
                  : isScrolled ? "text-slate-600" : "text-white/90"
                  }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/hosting"
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors shadow-lg shadow-blue-500/30"
            >
              Compare Hosting
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-slate-900"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} className={!isScrolled ? "text-slate-900" : "text-slate-900"} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl py-4 flex flex-col px-4 border-t border-slate-100">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="py-3 px-4 text-slate-700 font-medium hover:bg-slate-50 hover:text-blue-600 rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/hosting"
              className="mt-4 bg-blue-600 text-white px-4 py-3 rounded-lg text-center font-medium"
              onClick={() => setIsOpen(false)}
            >
              Compare Hosting
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
