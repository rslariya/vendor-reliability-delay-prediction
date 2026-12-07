import Navbar from './components/Navbar';
import OverviewSection from './components/OverviewSection';
import VendorScorecard from './components/VendorScorecard';
import ModelComparison from './components/ModelComparison';
import RiskTiers from './components/RiskTiers';
import RiskSimulator from './components/RiskSimulator';
import ShapSection from './components/ShapSection';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="pt-16">
        <OverviewSection />
        <VendorScorecard />
        <ModelComparison />
        <RiskTiers />
        <RiskSimulator />
        <ShapSection />
      </main>
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        SCMS Supply Chain Delivery & Delay Risk Analytics • 10,324 Shipments (2006–2015) • SLA Grace = 7 Days
      </footer>
    </div>
  );
}
