import { SupportConciergeChat } from "./components/SupportConciergeChat";

function App() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center text-white font-bold text-xl">S</div>
          <span className="text-xl font-bold text-slate-800 tracking-tight">SaaSify</span>
        </div>
        <nav className="flex gap-6 text-sm font-medium text-slate-600">
          <a href="#" className="text-blue-600">Dashboard</a>
          <a href="#" className="hover:text-slate-900 transition-colors">Projects</a>
          <a href="#" className="hover:text-slate-900 transition-colors">Settings</a>
        </nav>
        <div className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden flex items-center justify-center">
          <span className="text-slate-500 text-xs font-semibold">U</span>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex flex-1 max-w-7xl w-full mx-auto p-6 gap-8 relative h-[calc(100vh-73px)]">
        {/* Mock Application Content */}
        <main className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm p-8 overflow-y-auto hidden md:block">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Welcome back, User!</h1>
          <p className="text-slate-500 mb-8">Here's an overview of your recent activity and metrics.</p>
          
          <div className="grid grid-cols-3 gap-4 mb-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-slate-50 p-6 rounded-lg border border-slate-100">
                <div className="w-10 h-10 rounded bg-blue-100 mb-4"></div>
                <div className="h-4 w-24 bg-slate-200 rounded mb-2"></div>
                <div className="h-8 w-16 bg-slate-300 rounded"></div>
              </div>
            ))}
          </div>

          <div className="h-64 bg-slate-50 rounded-lg border border-slate-100 p-6">
            <div className="h-4 w-32 bg-slate-200 rounded mb-4"></div>
            <div className="w-full h-full border-t border-slate-200 mt-4 relative">
              <div className="absolute bottom-0 left-[10%] w-[10%] h-[40%] bg-blue-400 rounded-t opacity-80"></div>
              <div className="absolute bottom-0 left-[30%] w-[10%] h-[70%] bg-blue-500 rounded-t opacity-80"></div>
              <div className="absolute bottom-0 left-[50%] w-[10%] h-[50%] bg-blue-400 rounded-t opacity-80"></div>
              <div className="absolute bottom-0 left-[70%] w-[10%] h-[90%] bg-blue-600 rounded-t opacity-80"></div>
            </div>
          </div>
        </main>

        {/* Support Concierge Sidebar */}
        <aside className="w-full md:w-[380px] flex-shrink-0 h-full flex flex-col">
          <SupportConciergeChat />
        </aside>
      </div>
    </div>
  );
}

export default App;
