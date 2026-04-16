import { Bell, Activity } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const titles: Record<string, string> = {
  '/': 'Dashboard',
  '/timeline': 'Health Timeline',
  '/insights': 'Insights & Predictions',
  '/profile': 'My Profile',
};

export default function TopBar() {
  const location = useLocation();
  const title = titles[location.pathname] ?? 'HealthSync+';

  return (
    <header className="bg-white border-b border-slate-100 px-4 sm:px-6 py-4 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-3 lg:hidden">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
          <Activity className="w-4 h-4 text-white" />
        </div>
        <span className="font-bold text-slate-800">
          HealthSync<span className="text-blue-600">+</span>
        </span>
      </div>
      <h1 className="text-lg font-bold text-slate-800 hidden lg:block">{title}</h1>
      <div className="flex items-center gap-2">
        <button className="w-9 h-9 rounded-xl hover:bg-slate-100 flex items-center justify-center transition-colors relative">
          <Bell className="w-4.5 h-4.5 w-[18px] h-[18px] text-slate-500" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
        </button>
        <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center">
          <span className="text-white text-sm font-bold">AC</span>
        </div>
      </div>
    </header>
  );
}
