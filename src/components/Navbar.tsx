import { Heart, Activity, FileText, BrainCircuit, Compass } from "lucide-react";

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

export default function Navbar({ currentTab, setCurrentTab }: NavbarProps) {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: Compass },
    { id: "chat", label: "AI Doctor Chat", icon: BrainCircuit },
    { id: "analyzer", label: "Lab Analyzer", icon: FileText },
    { id: "assessment", label: "Metabolic Health", icon: Activity },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/40 bg-white/30 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.05)]">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div 
          onClick={() => setCurrentTab("dashboard")} 
          className="flex cursor-pointer items-center space-x-3.5 transition-transform active:scale-95"
          id="navbar-logo"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg shadow-emerald-600/15">
            <Heart className="h-5 w-5 fill-white text-white" />
          </div>
          <div>
            <span className="font-sans text-xl font-bold tracking-tight text-slate-900">
              tap<span className="text-emerald-600">.health</span>
            </span>
            <span className="ml-2 rounded-full bg-emerald-50 border border-emerald-100 px-2 py-0.5 font-mono text-[9px] font-bold text-emerald-700 uppercase tracking-widest">
              v2.0 AI
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-1.5" id="desktop-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => setCurrentTab(item.id)}
                className={`flex items-center space-x-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-emerald-600/90 backdrop-blur-md border border-emerald-500/20 text-white shadow-md shadow-emerald-600/10"
                    : "text-slate-600 hover:bg-white/40 hover:text-slate-950 backdrop-blur-sm"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Action Button */}
        <div className="flex items-center space-x-3">
          <div className="hidden sm:flex items-center space-x-2 rounded-full bg-emerald-50 border border-emerald-100 px-3.5 py-1.5 text-xs font-bold text-emerald-700 uppercase tracking-wider">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
            </span>
            <span>Gateway Online</span>
          </div>
        </div>
      </div>

      {/* Mobile Nav Bar - sticky bottom style or top row */}
      <div className="md:hidden flex border-t border-white/40 bg-white/40 backdrop-blur-xl px-2 py-1.5" id="mobile-nav">
        <div className="grid w-full grid-cols-4 gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentTab(item.id)}
                className={`flex flex-col items-center justify-center rounded-lg py-1.5 text-xs transition-colors cursor-pointer ${
                  isActive ? "text-emerald-600 font-semibold" : "text-slate-500 hover:text-emerald-600"
                }`}
              >
                <Icon className="h-5 w-5 mb-0.5" />
                <span className="text-[10px] tracking-wide font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
