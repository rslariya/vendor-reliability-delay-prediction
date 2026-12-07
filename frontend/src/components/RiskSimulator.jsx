import { useState } from 'react';
import { Target, SlidersHorizontal, Info } from 'lucide-react';
import { SectionHeader, Card, Callout } from './ui';
import { RISK_TIERS } from '../data/projectData';

const MODES = [
  { label: 'Air (fastest)', value: 'air', riskAdd: 0 },
  { label: 'Truck', value: 'truck', riskAdd: 8 },
  { label: 'Ocean (slowest)', value: 'ocean', riskAdd: 14 },
];

const VENDOR_TIERS = [
  { label: 'Top-tier (score 95-100)', value: 'top', riskAdd: -8 },
  { label: 'Mid-tier (score 90-94)', value: 'mid', riskAdd: 2 },
  { label: 'Bottom-tier (Cipla, Aurobindo, Orgenics)', value: 'bottom', riskAdd: 14 },
];

const BUFFER_OPTIONS = [
  { label: 'Tight (< 7 days)', value: 16 },
  { label: 'Moderate (7-14 days)', value: 8 },
  { label: 'Generous (> 14 days)', value: -4 },
];

const WEIGHT_OPTIONS = [
  { label: 'Light (< 5 kg)', value: -2 },
  { label: 'Medium (5-50 kg)', value: 3 },
  { label: 'Heavy (> 50 kg)', value: 10 },
];

const tierFor = (p) => (p < 20 ? 'Low Risk' : p < 50 ? 'Medium Risk' : 'High Risk');
const tierStyle = (tier) => {
  if (tier === 'Low Risk') return { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-800', dot: 'bg-emerald-500' };
  if (tier === 'Medium Risk') return { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-800', dot: 'bg-amber-500' };
  return { bg: 'bg-coral-50', border: 'border-coral-200', text: 'text-coral-800', dot: 'bg-coral-500' };
};

const actions = {
  'Low Risk': 'Routine handling. No expediting needed; standard tracking is sufficient.',
  'Medium Risk':
    'Add to the weekly buffer review. Confirm the scheduled date with the vendor and consider safety stock for the destination.',
  'High Risk':
    'Proactive triage: escalate to the planner, consider expedited mode or split shipment, pre-position buffer stock, and monitor weekly until delivery.',
};

function RangeSlider({ value, onValueChange, min, max, step }) {
  return (
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onValueChange(Number(e.target.value))}
      className="w-full h-1.5 bg-slate-600/60 rounded-lg appearance-none cursor-pointer accent-emerald-500"
    />
  );
}

export default function RiskSimulator() {
  const [buffer, setBuffer] = useState(BUFFER_OPTIONS[1].value);
  const [weight, setWeight] = useState(WEIGHT_OPTIONS[1].value);
  const [mode, setMode] = useState(MODES[1].value);
  const [vendorTier, setVendorTier] = useState(VENDOR_TIERS[1].value);
  const [countryRisk, setCountryRisk] = useState(0);

  const riskAdd = {
    buffer: Number(buffer),
    weight: Number(weight),
    mode: Number(MODES.find((m) => m.value === mode)?.riskAdd),
    vendor: Number(VENDOR_TIERS.find((v) => v.value === vendorTier)?.riskAdd),
    country: countryRisk,
  };

  const base = 12; // overall late rate 11.5% >= 12
  const raw = base + riskAdd.buffer + riskAdd.weight + riskAdd.mode + riskAdd.vendor + riskAdd.country;
  const probability = Math.min(95, Math.max(5, raw));
  const tier = tierFor(probability);
  const style = tierStyle(tier);
  const tierData = RISK_TIERS.find((t) => t.level === tier);

  return (
    <section id="risk-simulator" className="section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="What-If Shipment Risk Estimator"
          subtitle="Objective 4 - Interactive risk simulator. Adjust shipment attributes to see the estimated delay-risk tier and recommended action."
        />

        <div className="grid lg:grid-cols-12 gap-9">
          {/* Controls */}
          <div className="lg:col-span-5 what-if-panel">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600">
                <SlidersHorizontal size={20} strokeWidth={2} />
              </div>
              <h3 className="font-bold text-white text-lg">Estimate delay risk</h3>
              <Info size={16} className="text-emerald-400" />
            </div>
            <p className="text-slate-300 text-sm mb-8">
              Scores are driven by the project's top predictive drivers (schedule buffer, weight, mode, vendor history,
              destination country). This is a screening estimator based on the project's driver analysis, not the trained
              model itself.
            </p>

            <div className="space-y-7">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-slate-200">Schedule buffer (lead time)</label>
                  <span className="text-xs text-emerald-400 font-mono">{BUFFER_OPTIONS.find((b) => b.value === buffer)?.label}</span>
                </div>
                <RangeSlider
                  value={buffer}
                  onValueChange={setBuffer}
                  min={-4}
                  max={16}
                  step={4}
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-slate-200">Shipment mode</label>
                </div>
                <div className="flex gap-2">
                  {MODES.map((m) => (
                    <button
                      key={m.label}
                      onClick={() => setMode(m.value)}
                      className={`flex-1 py-2 rounded-lg border text-xs font-medium transition-all ${
                        mode === m.value
                          ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
                          : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:border-slate-500'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-slate-200">Vendor tier (reliability)</label>
                </div>
                <div className="flex gap-2">
                  {VENDOR_TIERS.map((v) => (
                    <button
                      key={v.label}
                      onClick={() => setVendorTier(v.value)}
                      className={`flex-1 py-2 rounded-lg border text-xs font-medium leading-tight transition-all ${
                        vendorTier === v.value
                          ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
                          : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:border-slate-500'
                      }`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-slate-200">
                    Destination risk (country)
                  </label>
                  <span className="text-xs text-emerald-400 font-mono">{countryRisk >= 0 ? '+' : ''}{countryRisk} pts</span>
                </div>
                <RangeSlider
                  value={countryRisk}
                  onValueChange={setCountryRisk}
                  min={-6}
                  max={18}
                  step={2}
                />
              </div>

              <div className="pt-4 border-t border-slate-700/50">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span>Estimated delay probability</span>
                  <span className="font-bold text-white">{probability}%</span>
                </div>
                <div className="h-2 bg-slate-700/50 rounded-lg overflow-hidden">
                  <div
                    className={`h-full ${probability < 20 ? 'bg-emerald-500' : probability < 50 ? 'bg-amber-500' : 'bg-coral-500'}`}
                    style={{ width: `${probability}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
          {/* Result */}
          <div className="lg:col-span-7">
            <Card className="h-full flex flex-col">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-navy-900 text-lg">Estimated risk tier</h3>
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-white shadow-lg ${
                  style.dot
                }`}>
                  {tier === 'Low Risk' ? 'L' : tier === 'Medium Risk' ? 'M' : 'H'}
                </div>
              </div>
              <div className={`p-5 rounded-xl mb-6 ${style.bg} ${style.border}`}>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-5xl font-bold text-navy-900">{probability}%</span>
                  <span className="text-sm font-medium text-slate-500">delay probability</span>
                </div>
                <div className={`font-bold text-lg ${style.text} uppercase tracking-wider`}>
                  {tier}
                </div>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {tierData.description}
                </p>
              </div>
              <div className="mb-6">
                <h4 className="font-bold text-navy-900 text-sm mb-3 flex items-center gap-2">
                  <Target size={16} strokeWidth={2} /> Recommended action
                </h4>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 leading-relaxed">
                  {actions[tier]}
                </div>
              </div>
              <div className="mt-auto pt-6 border-t border-slate-200">
                <Callout type="info" title="How the estimate works">
                  Starts from the overall late rate (~11.5%) and adds driver points from the project's SHAP/permutation
                  analysis: tight schedule buffers, Ocean freight, heavy weight, bottom-tier vendors (Cipla, Aurobindo,
                  Orgenics) and high-risk destinations (South Africa, Congo DRC) all push the tier up. The thresholds
                  mirror the project's risk levels: &lt; 20% Low, 20-50% Medium, &gt;= 50% High.
                </Callout>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
