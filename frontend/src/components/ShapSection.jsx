import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { SHAP_FEATURES, RECOMMENDATIONS } from '../data/projectData';

export default function ShapSection() {
  return (
    <section id="shap" className="section">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-navy-900">Root-Cause Drivers & Final Recommendations</h2>
          <p className="text-sm text-slate-500">Top SHAP predictors and operational actions</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="card h-72">
            <h3 className="font-bold text-navy-900 text-sm mb-3">Top Delay Predictors (Relative Importance)</h3>
            <ResponsiveContainer width="100%" height="90%">
              <BarChart data={SHAP_FEATURES.slice(0, 7)} layout="vertical" margin={{ left: 115, right: 15 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="feature" type="category" width={110} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="importance" fill="#0F172A" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-3">
            {RECOMMENDATIONS.map((r, i) => (
              <div key={i} className="card !p-4">
                <h4 className="font-bold text-navy-900 text-sm mb-1">{r.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
