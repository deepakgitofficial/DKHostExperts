import { Check, X, ShieldCheck } from "lucide-react";

export default function ReviewCard({ review, provider }) {
  if (!provider) return null;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300">
      <div className="p-6 md:p-8">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          
          <div className="w-full md:w-1/3 flex flex-col items-center">
            <div className="bg-slate-50 border border-slate-100 p-6 rounded-xl w-full flex items-center justify-center mb-6 h-32">
              <span className="text-2xl font-bold text-slate-900">{provider.name}</span>
            </div>
            
            <div className="flex flex-col items-center justify-center w-full">
              <div className="flex items-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className={`w-6 h-6 ${i < Math.floor(provider.rating) ? 'text-amber-400' : 'text-slate-200'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <div className="text-3xl font-bold text-slate-900">{provider.rating}<span className="text-base font-medium text-slate-500">/5</span></div>
              <div className="mt-4 flex items-center text-xs text-emerald-600 font-semibold uppercase tracking-wider bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                <ShieldCheck size={14} className="mr-1" /> Verified Review
              </div>
            </div>
            
            <a 
              href={provider.link}
              target="_blank"
              rel="noopener noreferrer" 
              className="mt-6 w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-center shadow-lg shadow-blue-500/30 transition-all font-medium text-sm"
            >
              Visit {provider.name}
            </a>
          </div>

          <div className="w-full md:w-2/3 border-t md:border-t-0 md:border-l border-slate-100 pt-6 md:pt-0 md:pl-8">
            <h3 className="text-xl font-bold text-slate-900 mb-4">Our Verdict</h3>
            <p className="text-slate-600 leading-relaxed mb-8 text-base">
              {review.fullReview}
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="flex items-center font-bold text-slate-900 mb-4 text-emerald-600">
                  <span className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center mr-2">
                    <Check size={14} className="text-emerald-700" />
                  </span>
                  Pros
                </h4>
                <ul className="space-y-3">
                  {review.pros.map((pro, index) => (
                    <li key={index} className="flex items-start text-slate-600 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-1.5 mr-2"></div> {pro}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="flex items-center font-bold text-slate-900 mb-4 text-red-500">
                  <span className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center mr-2">
                    <X size={14} className="text-red-600" />
                  </span>
                  Cons
                </h4>
                <ul className="space-y-3">
                  {review.cons.map((con, index) => (
                    <li key={index} className="flex items-start text-slate-600 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-1.5 mr-2"></div> {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
