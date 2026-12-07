import { useState, useEffect, useRef } from 'react';
import {
  LayoutDashboard,
  BarChart3,
  ShieldAlert,
  PieChart,
  Bot,
  Target,
  AlertTriangle,
  FileText,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
} from 'lucide-react';
import { NavLink } from './ui';

const sections = [
  { id: 'overview', label: 'Executive Overview', Icon: LayoutDashboard },
  { id: 'vendors', label: 'Vendor Scorecard', Icon: ShieldAlert },
  { id: 'modeling', label: 'Predictive Modeling', Icon: Bot },
  { id: 'risk', label: 'Risk Tiers & Simulator', Icon: Target },
  { id: 'shap', label: 'SHAP & Recommendations', Icon: FileText },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('overview');

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      let current = sections[0].id;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && y >= el.offsetTop - 120) current = s.id;
      }
      setActive(current);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <nav className="fixed top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-navy-900 flex items-center justify-center text-white font-bold">
              SC
            </div>
            <span className="font-bold text-navy-900 tracking-tight">SCMS Risk Analytics</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            {sections.map((s) => (
              <NavLink
                key={s.id}
                to={`#${s.id}`}
                active={active === s.id}
                Icon={s.Icon}
                onClick={() => scrollTo(s.id)}
              >
                {s.label}
              </NavLink>
            ))}
          </div>
          <button
            className="md:hidden p-2 text-slate-600 hover:text-navy-900"
            onClick={() => setOpen(!open)}
            aria-label="Open menu"
          >
            {open ? <X size={24} strokeWidth={2.5} /> : <Menu size={24} strokeWidth={2.5} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-b border-slate-200 bg-white">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-2">
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                className={`w-full text-left px-4 py-3 rounded-xl transition-all ${
                  active === s.id
                    ? 'bg-emerald-50 text-emerald-700 font-medium'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-navy-900'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
