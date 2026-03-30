import { ArrowRight, Server, Shield, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-900 border-b border-slate-200">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-slate-900 to-slate-900 opacity-90 mix-blend-multiply"></div>
        {/* Abstract pattern or simple illustration background */}
        <div className="absolute right-0 top-0 opacity-10 w-1/2 h-full bg-[radial-gradient(circle_at_center,_var(--color-primary-500)_0%,_transparent_50%)]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-sm font-medium mb-6 backdrop-blur-sm border border-blue-500/20">
              <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
              Best Hosting Deals 2026
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Find the Best <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Web Hosting</span> for Your Website
            </h1>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed max-w-xl">
              Compare top hosting providers, read honest reviews, and get the best deals to launch your website today with confidence.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/hosting" 
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-600/30 hover:-translate-y-0.5"
              >
                Compare Hosting <ArrowRight size={20} />
              </Link>
              <Link 
                to="/reviews" 
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-slate-300 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:text-white transition-all backdrop-blur-sm"
              >
                Read Reviews
              </Link>
            </div>
            
            <div className="mt-10 flex items-center gap-6 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <Shield className="text-emerald-400" size={18} /> Trusted Partners
              </div>
              <div className="flex items-center gap-2">
                <Zap className="text-amber-400" size={18} /> Fast Servers
              </div>
              <div className="flex items-center gap-2">
                <Server className="text-blue-400" size={18} /> 99.9% Uptime
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            {/* Simple Graphic / Illustration using standard HTML/CSS */}
            <div className="relative w-full max-w-lg mx-auto">
              <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full translate-y-20"></div>
              <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-2xl relative">
                <div className="flex items-center gap-3 mb-6 border-b border-slate-700 pb-4">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="bg-slate-900 rounded px-3 py-1 text-xs text-slate-400 w-full flex align-center items-center">
                    <span className="opacity-50 mr-2">https://</span>yourwebsite.com
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-slate-700/50 rounded-xl border border-slate-600/50">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white">
                        <Server size={20} />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-white">Dedicated Cloud</div>
                        <div className="text-xs text-slate-400">Status: Excellent</div>
                      </div>
                    </div>
                    <div className="text-emerald-400 text-sm font-medium flex items-center gap-1">
                      <Zap size={14} /> 99.99%
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-slate-700/50 rounded-xl border border-slate-600/50">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center text-white">
                        <Shield size={20} />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-white">SSL Certificate</div>
                        <div className="text-xs text-slate-400">Secured & Active</div>
                      </div>
                    </div>
                    <div className="text-emerald-400 text-sm font-medium">Valid</div>
                  </div>
                  
                  <div className="h-24 bg-gradient-to-t from-blue-900/50 to-transparent rounded-xl border border-blue-500/20 mt-4 flex items-end p-4">
                    <div className="w-full flex justify-between items-end h-full gap-2 opacity-70">
                      {[40, 60, 45, 80, 55, 90, 75].map((h, i) => (
                        <div key={i} className="w-full bg-blue-500 rounded-t-sm" style={{ height: `${h}%` }}></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
