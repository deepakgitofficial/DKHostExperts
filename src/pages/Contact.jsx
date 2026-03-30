import React from 'react';
import { Mail, MessageSquare, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  return (
    <div className="bg-slate-50 min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-6">
            <MessageSquare size={16} /> Get In Touch
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">Contact DK Host Experts</h1>
          <p className="text-lg text-slate-600">
            Have a question about a review, a hosting provider, or just want to say hello? Drop us a message below and our team will get back to you shortly.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/40 border border-slate-200 p-8 md:p-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-8">Send us a Message</h2>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="block text-sm font-semibold text-slate-700">Full Name</label>
                    <input type="text" id="name" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-sm font-semibold text-slate-700">Email Address</label>
                    <input type="email" id="email" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm" placeholder="john@example.com" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="subject" className="block text-sm font-semibold text-slate-700">Subject</label>
                  <input type="text" id="subject" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm" placeholder="How can we help you?" />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="message" className="block text-sm font-semibold text-slate-700">Message</label>
                  <textarea id="message" rows="5" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm resize-none" placeholder="Write your message here..."></textarea>
                </div>
                
                <button type="submit" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-500/30 w-full sm:w-auto">
                  Send Message <Send size={18} />
                </button>
              </form>
            </div>
          </div>
          
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-slate-900 rounded-2xl p-8 text-white relative overflow-hidden h-full flex flex-col shadow-xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
              
              <h3 className="text-xl font-bold mb-8 relative z-10">Contact Information</h3>
              
              <div className="space-y-8 relative z-10 flex-1">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 shrink-0 border border-blue-500/30">
                    <Mail size={20} />
                  </div>
                  <div>
                    <div className="text-sm text-slate-400 mb-1">Email</div>
                    <a href="mailto:hello@dkhostexperts.com" className="text-white font-medium hover:text-blue-400 transition-colors">hello@dkhostexperts.com</a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 shrink-0 border border-blue-500/30">
                    <Phone size={20} />
                  </div>
                  <div>
                    <div className="text-sm text-slate-400 mb-1">Phone</div>
                    <a href="tel:+1234567890" className="text-white font-medium hover:text-blue-400 transition-colors">+1 (234) 567-890</a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 shrink-0 border border-blue-500/30">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div className="text-sm text-slate-400 mb-1">Office</div>
                    <address className="text-white font-medium not-italic">
                      123 Hosting Way<br />
                      Suite 400<br />
                      Tech City, TC 10012
                    </address>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
