interface StatCardProps { title: string; value: string | number; icon: React.ReactNode; color?: string; change?: string }
export default function StatCard({ title, value, icon, color = "#0C449F", change }: StatCardProps) {
  return (
    <div className="rounded-xl p-6 shadow-sm border flex items-center gap-4" style={{background:"#FFFFFF",borderColor:"#E5E7EB"}}>
      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white shrink-0" style={{background:color}}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium" style={{color:"#6B7280"}}>{title}</p>
        <p className="text-2xl font-bold mt-0.5" style={{color:"#111827"}}>{value}</p>
        {change && <p className="text-xs mt-1" style={{color:"#16A34A"}}>{change}</p>}
      </div>
    </div>
  );
}
