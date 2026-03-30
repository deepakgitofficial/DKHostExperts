import React from 'react';
import HostingCard from "../components/HostingCard";
import { hostingProviders } from "../data/mockData";
import { Server, Filter, Search } from "lucide-react";
import { motion } from "framer-motion";

export default function Hosting() {
  return (
    <div className="bg-slate-50 min-h-screen pt-32 pb-24">
      {/* Header */}
      <div className="container mx-auto px-4 md:px-6 mb-16">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-6">
            <Server size={16} /> Best Hosting for 2026
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">Compare Top Web Hosting Providers</h1>
          <p className="text-lg text-slate-600">
            Find the perfect home for your website. We've compared uptime, speed, customer support, and pricing to help you make an informed decision and secure the best deals.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        {/* Filters/Search (UI Only) */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row justify-between items-center mb-10 gap-4">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search providers..." 
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-3 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
            <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium whitespace-nowrap shadow-md shadow-blue-500/20">
              <Filter size={16} /> All
            </button>
            <button className="px-4 py-2 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 text-sm font-medium whitespace-nowrap transition-colors">
              Shared
            </button>
            <button className="px-4 py-2 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 text-sm font-medium whitespace-nowrap transition-colors">
              WordPress
            </button>
            <button className="px-4 py-2 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 text-sm font-medium whitespace-nowrap transition-colors">
              VPS
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {hostingProviders.map((provider, index) => (
            <motion.div
              key={provider.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <HostingCard provider={provider} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
