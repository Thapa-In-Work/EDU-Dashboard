export default function Card({ title, action, icon: Icon, children, className = "" }) {
  return (
    <div className={`bg-white rounded-2xl border border-slate-100 shadow-sm p-4 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 ${className}`}>
      {title && (
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            {Icon && <Icon size={16} className="text-violet-500" />}
            <h3 className="font-semibold text-slate-800 text-sm">{title}</h3>
          </div>
          {action && <span className="text-xs text-violet-500 font-medium cursor-pointer hover:underline">{action}</span>}
        </div>
      )}
      {children}
    </div>
  );
}
