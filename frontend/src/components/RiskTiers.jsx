import { ShieldCheck, AlertTriangle, AlertCircle, Users } from 'lucide-react';
import { SectionHeader, Card, Callout } from './ui';
import { RISK_TIERS, RISK_TIER_NOTE } from '../data/projectData';

export default function RiskTiers() {
  return (
    <section id="risk-tiers" className="section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Shipment Risk Tiers"
          subtitle="Objective 4 — Actionable risk stratification. Combined risk = average of delay probability and SLA-breach probability (Random Forest, unseen test set of 2,074 shipments)."
        />

        <div className="grid gap-5 md:grid-cols-3 mb-10">
          {RISK_TIERS.map((tier) => (
            <Card
              key={tier.level}
              className={`group relative p-6 md:p-8 border-l-4 border-transparent ${
                tier.level === 'High Risk'
                  ? 'border-coral-500 shadow-card-hover'
                  : tier.level === 'Medium Risk'
                  ? 'border-amber-500 shadow-card-hover'
                  : 'border-emerald-500 shadow-card-hover'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                  tier.level === 'High Risk' ? 'bg-coral-500' : tier.level === 'Medium Risk' ? 'bg-amber-500' : 'bg-emerald-500'
                }`}>
                  {tier.level === 'High Risk' ? 'H' : tier.level === 'Medium Risk' ? 'M' : 'L'}
                </div>
                <span
                  className={`text-xs font-bold uppercase border px-2 py-0.5 rounded ${
                    tier.level === 'High Risk'
                      ? 'bg-coral-50 text-coral-700 border-coral-200'
                      : tier.level === 'Medium Risk'
                      ? 'bg-amber-50 text-amber-700 border-amber-200'
                      : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  }`}
                >
                  {tier.range}
                </span>
              </div>
              <div className="flex items-baseline gap-1 mb-3">
                <span className="text-4xl font-bold text-navy-900">{tier.shipments}</span>
                <span className="text-sm text-slate-500 font-medium">test shipments</span>
              </div>
              <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-4">
                {tier.share}% of test set
              </p>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Actual delay rate</span>
                  <span className={`font-bold ${tier.level === 'High Risk' ? 'text-coral-700' : tier.level === 'Medium Risk' ? 'text-amber-700' : 'text-emerald-700'}`}>
                    {tier.actualDelay}%
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Actual SLA-breach rate</span>
                  <span className={`font-bold ${tier.level === 'High Risk' ? 'text-coral-700' : tier.level === 'Medium Risk' ? 'text-amber-700' : 'text-emerald-700'}`}>
                    {tier.actualSla}%
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Overall late rate</span>
                  <span className="text-slate-700 font-medium">11.5%</span>
                </div>
              </div>
              <p className="text-xs text-slate-600 mt-5 leading-relaxed">{tier.description}</p>
            </Card>
          ))}
        </div>

        <Callout type="info" title="How to read these tiers">
          {RISK_TIER_NOTE} The separation is real on unseen data: High-Risk shipments were actually late 28.2% of the
          time vs 0.7% for Low Risk — a 40× difference — so the tiers are useful for triage.
        </Callout>
      </div>
    </section>
  );
}