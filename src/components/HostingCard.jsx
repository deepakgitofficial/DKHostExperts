import { CheckCircle2, ChevronRight, ExternalLink } from "lucide-react";

export default function HostingCard({ provider }) {
  const { name, logo, description, price, rating, features, link, recommended } = provider;

  return (
    <div className={`relative bg-white rounded-2xl p-6 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${
      recommended ? "border-2 border-blue-500 shadow-xl shadow-blue-500/10" : "border border-slate-200 shadow-lg shadow-slate-200/50 hover:border-slate-300"
    }`}>
      {recommended && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider whitespace-nowrap shadow-lg shadow-blue-500/30">
          Editor's Choice
        </div>
      )}

      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-start justify-between mb-6 pb-6 border-b border-slate-100">
          <div className="flex-1 flex flex-col justify-center h-16 mr-4">
             {/* Simple fallback if image fails, and clean presentation */}
            <div className="flex items-center text-xl font-bold text-slate-900 border border-slate-100 rounded-lg py-2 px-3 shadow-sm bg-white">
              {/* <img src={logo} alt={`${name} logo`} className="h-8 max-w-full object-contain" /> */}
              {name}
            </div>
          </div>
          <div className="text-right flex-shrink-0">
            <div className="flex items-center justify-end gap-1 mb-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-amber-400' : 'text-slate-200'}`} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <div className="text-sm font-semibold text-slate-700">{rating}/5.0</div>
          </div>
        </div>

        {/* Content */}
        <div className="mb-6 flex-1 text-left">
          <p className="text-slate-600 text-sm mb-6 leading-relaxed">
            {description}
          </p>
          <ul className="space-y-3">
            {features.slice(0, 3).map((feature, index) => (
              <li key={index} className="flex items-start text-sm text-slate-700">
                <CheckCircle2 size={16} className="text-emerald-500 mr-2 mt-0.5 flex-shrink-0" />
                <span className="font-medium text-slate-600">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Pricing & CTA */}
        <div className="mt-auto pt-6 border-t border-slate-100 flex flex-col items-center">
          <div className="text-center mb-4">
            <span className="text-slate-500 text-sm font-medium">Starting from</span>
            <div className="flex items-baseline justify-center">
              <span className="text-2xl font-bold text-slate-900">$</span>
              <span className="text-4xl font-extrabold text-slate-900 tracking-tight">{price}</span>
              <span className="text-slate-500 ml-1">/mo</span>
            </div>
          </div>
          
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-sm font-bold transition-all ${
              recommended 
                ? "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/30" 
                : "bg-slate-900 hover:bg-slate-800 text-white shadow-lg shadow-slate-900/20"
            }`}
          >
            Check Latest Price <ExternalLink size={16} />
          </a>
          
          {/* Detailed Review link */}
          <a href="/reviews" className="mt-4 text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center justify-center group">
            Read Full Review <ChevronRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </div>
  );
}
