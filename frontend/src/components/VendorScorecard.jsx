import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { VENDORS } from '../data/projectData';

export default function VendorScorecard() {
  const featured = [...VENDORS.slice(0, 5), ...VENDORS.slice(-4)];
  return (
    <section id="vendors" className="section">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-navy-900">Vendor Reliability Scorecard</h2>
          <p className="text-sm text-slate-500">Top performers vs. highest-risk external vendors (≥ 30 shipments)</p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
            <div className="text-xs font-bold uppercase text-emerald-800 mb-1">Top Performers (100.0 Score)</div>
            <div className="text-sm text-emerald-950 font-medium">Bristol-Myers Squibb, Micro Labs, Pharmacy Direct (0% SLA breach)</div>
          </div>
          <div className="p-4 rounded-xl bg-coral-50 border border-coral-200">
            <div className="text-xs font-bold uppercase text-coral-800 mb-1">High-Risk Watchlist</div>
            <div className="text-sm text-coral-950 font-medium">Cipla (87.9 • 12.0% SLA breach), Aurobindo (88.0 • 10.2%), Orgenics (91.1)</div>
          </div>
        </div>

        <div className="card h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={featured} layout="vertical" margin={{ left: 150, right: 20 }}>
              <XAxis type="number" domain={[80, 100]} tick={{ fontSize: 11 }} />
              <YAxis dataKey="name" type="category" width={145} tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="score" radius={[0, 4, 4, 0]}>
                {featured.map((v, i) => (
                  <Cell key={i} fill={v.tier === 'bottom' ? '#EF4444' : '#10B981'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
