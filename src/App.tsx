import React, { useState } from 'react';
import { LayoutDashboard, Code, Settings, Rocket, Menu, X } from 'lucide-react';
import Dashboard from './components/Dashboard';
import CodeViewer from './components/CodeViewer';
import ConfigPanel from './components/ConfigPanel';
import DeploymentGuide from './components/DeploymentGuide';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'code': return <CodeViewer />;
      case 'config': return <ConfigPanel />;
      case 'deploy': return <DeploymentGuide />;
      default: return <Dashboard />;
    }
  };

  const NavItem = ({ id, icon: Icon, label }: { id: string, icon: any, label: string }) => (
    <button
      onClick={() => {
        setActiveTab(id);
        setIsMobileMenuOpen(false);
      }}
      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all w-full text-left ${
        activeTab === id 
          ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' 
          : 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200'
      }`}
    >
      <Icon className="w-5 h-5" />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-black text-zinc-200 font-sans selection:bg-emerald-500/30">
      {/* Sidebar - Desktop */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-zinc-900/50 border-r border-zinc-800 hidden md:flex flex-col p-4 backdrop-blur-xl">
        <div className="flex items-center gap-3 px-4 py-6 mb-6 border-b border-zinc-800">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
            <span className="font-bold text-black">IB</span>
          </div>
          <div>
            <h1 className="font-bold text-white leading-none">Institutional</h1>
            <span className="text-xs text-zinc-500 font-mono">BOT DASHBOARD</span>
          </div>
        </div>

        <nav className="space-y-2 flex-1">
          <NavItem id="dashboard" icon={LayoutDashboard} label="Dashboard" />
          <NavItem id="code" icon={Code} label="Source Code" />
          <NavItem id="config" icon={Settings} label="Configuration" />
          <NavItem id="deploy" icon={Rocket} label="Deployment" />
        </nav>

        <div className="p-4 border-t border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs text-emerald-500 font-mono">SYSTEM ONLINE</span>
          </div>
          <div className="mt-2 text-xs text-zinc-600">
            v2.4.0-stable
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 bg-zinc-900 border-b border-zinc-800 p-4 z-50 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
            <span className="font-bold text-black">IB</span>
          </div>
          <span className="font-bold text-white">Institutional Bot</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-zinc-400">
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black z-40 pt-20 px-4 md:hidden">
          <nav className="space-y-2">
            <NavItem id="dashboard" icon={LayoutDashboard} label="Dashboard" />
            <NavItem id="code" icon={Code} label="Source Code" />
            <NavItem id="config" icon={Settings} label="Configuration" />
            <NavItem id="deploy" icon={Rocket} label="Deployment" />
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="md:ml-64 p-6 pt-24 md:pt-6 min-h-screen">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white capitalize">{activeTab}</h2>
            <p className="text-zinc-400 text-sm mt-1">
              {activeTab === 'dashboard' && 'Real-time performance monitoring'}
              {activeTab === 'code' && 'View and download bot source files'}
              {activeTab === 'config' && 'Manage trading parameters'}
              {activeTab === 'deploy' && 'VPS setup instructions'}
            </p>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <span className="px-3 py-1 rounded-full bg-zinc-800 border border-zinc-700 text-xs text-zinc-400 font-mono">
              London Session: ACTIVE
            </span>
          </div>
        </header>

        {renderContent()}
      </main>
    </div>
  );
}

export default App;
