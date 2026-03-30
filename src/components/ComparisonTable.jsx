import { CheckCircle, X, Info } from "lucide-react";
import { hostingProviders } from "../data/mockData";

export default function ComparisonTable() {
  return (
    <div className="overflow-x-auto bg-white rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/40">
      <table className="w-full text-left border-collapse min-w-[800px]">
        <thead>
          <tr>
            <th className="py-5 px-6 font-semibold text-slate-500 text-sm uppercase tracking-wider border-b border-slate-200 bg-slate-50">Provider</th>
            <th className="py-5 px-6 font-semibold text-slate-500 text-sm uppercase tracking-wider border-b border-slate-200 bg-slate-50">Starting Price</th>
            <th className="py-5 px-6 font-semibold text-slate-500 text-sm uppercase tracking-wider border-b border-slate-200 bg-slate-50">Uptime</th>
            <th className="py-5 px-6 font-semibold text-slate-500 text-sm uppercase tracking-wider border-b border-slate-200 bg-slate-50">Support</th>
            <th className="py-5 px-6 font-semibold text-slate-500 text-sm uppercase tracking-wider border-b border-slate-200 bg-slate-50 text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {hostingProviders.map((provider) => (
            <tr key={provider.id} className="hover:bg-slate-50/50 transition-colors group">
              <td className="py-5 px-6 whitespace-nowrap">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${provider.recommended ? 'bg-blue-500' : 'bg-slate-300'}`}></div>
                  <div>
                    <div className="font-bold text-slate-900 text-base">{provider.name}</div>
                    <div className="text-xs font-medium text-slate-500 flex items-center mt-0.5">
                      Rating: {provider.rating} <span className="text-amber-400 ml-1">★</span>
                    </div>
                  </div>
                </div>
              </td>
              <td className="py-5 px-6 whitespace-nowrap">
                <div className="font-bold text-slate-900 text-lg">${provider.price}<span className="text-sm font-normal text-slate-500">/mo</span></div>
              </td>
              <td className="py-5 px-6 whitespace-nowrap">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-sm font-semibold border border-emerald-100">
                  <CheckCircle size={14} /> {provider.uptime}
                </div>
              </td>
              <td className="py-5 px-6 whitespace-nowrap">
                <div className="text-sm font-medium text-slate-700">{provider.support}</div>
              </td>
              <td className="py-5 px-6 whitespace-nowrap text-right">
                <a
                  href={provider.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center px-6 py-2.5 rounded-lg text-sm font-bold transition-all shadow-sm
                    ${provider.recommended 
                      ? "bg-blue-600 text-white hover:bg-blue-700 hover:shadow-blue-500/25" 
                      : "bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                    }`}
                >
                  View Plans
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
