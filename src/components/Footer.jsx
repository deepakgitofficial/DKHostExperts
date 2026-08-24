import { Link } from "react-router-dom";
// import { Server, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { IoServer } from "react-icons/io5";
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-300">
      <div className="container mx-auto px-4 md:px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">

          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4 group">
              <div className="bg-blue-600 text-white p-2 rounded-lg group-hover:bg-blue-700 transition-colors">
                <IoServer size={24} />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                DK Host <span className="text-blue-500">Experts</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              We help you find the best web hosting provider for your needs by providing honest reviews, rigorous testing, and exclusive deals.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-slate-800 rounded-lg text-slate-400 hover:text-white hover:bg-blue-600 transition-colors">
                <FaFacebook size={18} />
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-lg text-slate-400 hover:text-white hover:bg-blue-400 transition-colors">
                <FaTwitter size={18} />
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-lg text-slate-400 hover:text-white hover:bg-pink-600 transition-colors">
                <FaInstagramSquare size={18} />
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-lg text-slate-400 hover:text-white hover:bg-blue-700 transition-colors">
                <FaLinkedin size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-base">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/hosting" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">Compare Hosting</Link></li>
              <li><Link to="/reviews" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">Web Hosting Reviews</Link></li>
              <li><Link to="/blog" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">Guides & Tutorials</Link></li>
              <li><Link to="/contact" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-base">Top Providers</h3>
            <ul className="space-y-3">
              <li><a href="#ref=bluehost" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">Bluehost Review</a></li>
              <li><a href="#ref=hostinger" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">Hostinger Review</a></li>
              <li><a href="#ref=siteground" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">SiteGround Review</a></li>
              <li><a href="#ref=a2hosting" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">A2 Hosting Review</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-base">Legal</h3>
            <ul className="space-y-3">
              <li><Link to="#" className="text-sm text-slate-400 hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="#" className="text-sm text-slate-400 hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link to="#" className="text-sm text-slate-400 hover:text-white transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-xs text-slate-500 text-center">
          <p className="mb-2">
            <strong>Affiliate Disclaimer:</strong> DK Host Experts is an independent review site. We may earn a commission if you purchase through our links, at no extra cost to you. This helps support our rigorous testing process.
          </p>
          <p>
            &copy; {new Date().getFullYear()} DK Host Experts. All rights reserved. Built for conversion and performance.
          </p>
        </div>
      </div>
    </footer>
  );
}
