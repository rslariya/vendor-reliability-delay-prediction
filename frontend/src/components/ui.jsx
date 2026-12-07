export function SectionHeader({ title, subtitle }) {
  return (
    <div className="section-header animate-fade-in">
      <h2>{title}</h2>
      {subtitle && <p className="text-balance">{subtitle}</p>}
    </div>
  );
}

export function KpiCard({ label, value, delta, deltaLabel, icon: Icon, color, description }) {
  const colorMap = {
    emerald: 'text-emerald-600 bg-emerald-50 border-emerald-100',
    coral: 'text-coral-600 bg-coral-50 border-coral-100',
  };
  const cls = colorMap[color] || 'text-navy-900 bg-slate-100 border-slate-100';
  return (
    <div className="kpi-card animate-slide-up">
      <div className="flex items-center justify-between mb-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${cls}`}>
          <Icon size={20} strokeWidth={2.5} />
        </div>
      </div>
      <p className="text-slate-500 text-xs font-medium uppercase tracking-wider mb-1">{label}</p>
      <div className="flex items-baseline gap-1">
        <span className="text-3xl font-bold text-navy-900">{value}</span>
      </div>
      <p className="text-xs text-slate-600 mt-1">{deltaLabel}</p>
      <p className="text-[11px] text-slate-400 mt-2 leading-tight">{description}</p>
    </div>
  );
}

export function StatBadge({ label, value, variant = 'default' }) {
  const variants = {
    default: 'bg-white border-slate-200 text-slate-700',
    good: 'bg-emerald-50 border-emerald-200 text-emerald-700',
    warn: 'bg-amber-50 border-amber-200 text-amber-800',
    bad: 'bg-coral-50 border-coral-200 text-coral-800',
  };
  return (
    <div className={`p-4 rounded-xl text-center border ${variants[variant]}`}>
      <p className="text-[11px] uppercase tracking-wider font-semibold text-slate-500 mb-1">{label}</p>
      <p className="text-2xl font-bold text-navy-900">{value}</p>
    </div>
  );
}

export function Card({ children, className = '' }) {
  return <div className={`card ${className}`}>{children}</div>;
}

export function Callout({ type = 'info', title, children, className = '' }) {
  const styles = {
    info: 'bg-slate-50 border-slate-200 text-slate-900',
    warn: 'bg-amber-50 border-amber-200 text-amber-900',
    bad: 'bg-coral-50 border-coral-200 text-coral-900',
    good: 'bg-emerald-50 border-emerald-200 text-emerald-900',
    navy: 'bg-navy-900 border-navy-800 text-white',
  };
  return (
    <div className={`rounded-xl border p-5 my-6 ${styles[type]} ${className}`}>
      {title && (
        <h4 className="font-bold mb-2 flex items-center gap-2">
          {title}
        </h4>
      )}
      {children}
    </div>
  );
}

export function NavLink({ to, children, active, Icon, onClick }) {
  return (
    <a
      href={to}
      onClick={(e) => {
        onClick?.();
        e.preventDefault();
      }}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
        active
          ? 'bg-emerald-50 text-emerald-700 border-emerald-200 shadow-sm'
          : 'text-slate-600 hover:bg-slate-100 hover:text-navy-900'
      }`}
    >
      <Icon size={18} strokeWidth={2} />
      <span className="text-sm font-medium">{children}</span>
    </a>
  );
}