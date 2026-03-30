import React from 'react';
import Hero from "../components/Hero";
import HostingCard from "../components/HostingCard";
import ComparisonTable from "../components/ComparisonTable";
import { hostingProviders } from "../data/mockData";
import { Star, ShieldCheck, HelpCircle, Zap, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Hero />

      {/* Top Providers Section */}
      <section className="py-24 relative z-10 -mt-10 lg:-mt-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {hostingProviders.map((provider, index) => (
              <motion.div
                key={provider.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <HostingCard provider={provider} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Why Trust DK Host Experts?</h2>
            <p className="text-lg text-slate-500">We do the heavy lifting so you don't have to. Our team tests leading providers rigorously to bring you honest facts.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-200 hover:shadow-lg transition-all">
              <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-6 text-emerald-600 -rotate-6 shadow-sm border border-emerald-200">
                <Star size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Honest Reviews</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Unbiased, unvarnished write-ups covering both the pros and the real cons.</p>
            </div>
            
            <div className="text-center p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-200 hover:shadow-lg transition-all">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6 text-blue-600 rotate-3 shadow-sm border border-blue-200">
                <ShieldCheck size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Trusted Partners</h3>
              <p className="text-slate-600 text-sm leading-relaxed">We only list secure, established platforms that meet our strict reliability standards.</p>
            </div>
            
            <div className="text-center p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-200 hover:shadow-lg transition-all">
              <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-6 text-amber-600 -rotate-3 shadow-sm border border-amber-200">
                <Zap size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Best Price Deals</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Exclusive affiliate discounts help you secure the lowest starting tier prices.</p>
            </div>
            
            <div className="text-center p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-200 hover:shadow-lg transition-all">
              <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-6 text-indigo-600 rotate-6 shadow-sm border border-indigo-200">
                <HelpCircle size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Beginner Friendly</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Clear guides explicitly made for users building their first website.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Comparison */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-slate-100 to-transparent opacity-50 block ptr-events-none"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Compare at a Glance</h2>
              <p className="text-lg text-slate-600">Quickly identify the specs that matter most to your application.</p>
            </div>
            <Link to="/hosting" className="inline-flex items-center gap-2 text-blue-600 font-bold hover:text-blue-800 transition-colors">
              See detailed comparison <ArrowRight size={18} />
            </Link>
          </div>
          
          <ComparisonTable />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-blue-600 relative overflow-hidden">
        {/* Abstract background shapes */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-700 rounded-full blur-3xl opacity-50 translate-y-1/2 -translate-x-1/4"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col items-center text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white font-semibold text-sm mb-6 border border-white/20 backdrop-blur-md">
            Limited Time Offers Inside
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 max-w-3xl leading-tight">
            Ready to Start Your Website Journey Today?
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl">
            Choose a plan, claim your free domain, and transform your idea into reality with the finest hosts available.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link to="/hosting" className="flex items-center justify-center gap-2 bg-white text-blue-700 px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-blue-900/20 hover:bg-blue-50 hover:shadow-2xl hover:-translate-y-0.5 transition-all">
              Get Best Hosting Deal <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
