 import { useState } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';
import { MODEL_COMPARISON_DELAY, MODEL_COMPARISON_SLA } from '../data/projectData';

export default function ModelComparison() {
  const [target, setTarget] = useState('delay');
  const rows = target === 'delay' ? MODEL_COMPARISON_DELAY : MODEL_COMPARISON_SLA;

  return (
    <section id="modeling" className="section">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-navy-900">Predictive Model Performance</h2>
            <p className="text-sm text-slate-500">
              Leak-free grouped 80/20 test set (2,074 shipments) • 6 evaluated models benchmarked
            </p>
          </div>

          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1 self-start">
            <button
              onClick={() => setTarget('delay')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                target === 'delay' ? 'bg-navy-900 text-white shadow-sm' : 'text-slate-600 hover:text-navy-900'
              }`}
            >
              Delay Prediction
            </button>
            <button
              onClick={() => setTarget('sla')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                target === 'sla' ? 'bg-navy-900 text-white shadow-sm' : 'text-slate-600 hover:text-navy-900'
              }`}
            >
               {'SLA Breach (> 7d)'}
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 items-stretch">
          <div className="card lg:col-span-2 flex flex-col">
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={rows} margin={{ top: 10, right: 16, left: -12, bottom: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="model" tick={{ fontSize: 11 }} interval={0} />
                  <YAxis domain={[0, 1]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="rocAuc" name="ROC-AUC" fill="#0F172A" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="prAuc" name="PR-AUC" fill="#10B981" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="recall" name="Recall" fill="#64748B" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-200 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-slate-500 border-b border-slate-200">
                    <th className="py-2 pr-3 font-semibold">Model</th>
                    <th className="py-2 px-3 font-semibold">ROC-AUC</th>
                    <th className="py-2 px-3 font-semibold">PR-AUC</th>
                    <th className="py-2 px-3 font-semibold">F1-Score</th>
                    <th className="py-2 pl-3 font-semibold">Recall</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {rows.map((r, idx) => (
                    <tr key={r.model} className={idx === 0 ? 'bg-emerald-50/60 font-semibold text-navy-900' : 'text-slate-700'}>
                      <td className="py-2 pr-3">{r.model}</td>
                      <td className="py-2 px-3">{r.rocAuc.toFixed(3)}</td>
                      <td className="py-2 px-3">{r.prAuc.toFixed(3)}</td>
                      <td className="py-2 px-3">{r.f1.toFixed(3)}</td>
                      <td className="py-2 pl-3">{r.recall.toFixed(3)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card space-y-3 text-sm text-slate-600">
            <h3 className="font-bold text-navy-900 text-base">Validation Conclusions</h3>
            <p>• <strong>81.1% Delay Recall:</strong> Random Forest catches 4 out of 5 delays before shipment arrival.</p>
            <p>• <strong>Outperforms Linear & Distance Models:</strong> +0.067 ROC-AUC gain over Logistic Regression and SVM, and +0.351 over Baseline.</p>
            <p>• <strong>Temporal Stability:</strong> Retains <strong>0.822 ROC-AUC</strong> (0.844 SLA) when trained on ≤ 2013 and tested on 2014–15.</p>
            <p>• <strong>Leak-Free Split:</strong> Grouped by ASN/DN ID so duplicate delivery lines never leak across train/test.</p>
          </div>
        </div>
      </div>
    </section>
  );
}