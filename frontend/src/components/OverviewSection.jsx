import { ResponsiveContainer, PieChart, Pie, Tooltip, Cell, Label } from 'recharts';
import { Clock, ArrowUp, AlertCircle, ShieldAlert } from 'lucide-react';
import { KPIS, TIMELINESS } from '../data/projectData';

const IconMap = { Clock, ArrowUp, AlertCircle, ShieldAlert };

export default function OverviewSection() {
  const kpis = KPIS.slice(1);
  return (
    <section id="overview" className="section">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold mb-2">
            SCMS Supply Chain Analytics • 10,324 Shipments (2006–2015)
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-navy-900">Delivery & Delay Risk Executive Summary</h1>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {kpis.map((kpi) => {
            const Icon = IconMap[kpi.icon] || Clock;
            return (
              <div key={kpi.label} className="kpi-card">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold uppercase text-slate-500">{kpi.label}</span>
                  <Icon size={16} className="text-slate-400" />
                </div>
                <div className="text-2xl font-bold text-navy-900">{kpi.value}</div>
                <div className="text-xs text-slate-500 mt-1">{kpi.deltaLabel}</div>
              </div>
            );
          })}
        </div>

        <div className="card grid md:grid-cols-2 gap-6 items-center">
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Tooltip />
                <Pie data={TIMELINESS} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={58} outerRadius={85}>
                  {TIMELINESS.map((e, i) => <Cell key={i} fill={e.color} />)}
                  <Label value="88.6%" position="center" fill="#0F172A" style={{ fontSize: 18, fontWeight: 700 }} />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3">
            <h3 className="font-bold text-navy-900 text-lg">Key Baseline Findings</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>• <strong>88.6% on-time or early</strong> (61.3% exact schedule, 27.3% early).</li>
              <li>• <strong>11.5% delayed</strong> overall; <strong>7.4% (~764 orders)</strong> breached the 7-day SLA.</li>
              <li>• Internal warehouse (<em>SCMS from RDC</em>, ~50% of volume) behaves distinctly and is modeled separately from external vendors.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
