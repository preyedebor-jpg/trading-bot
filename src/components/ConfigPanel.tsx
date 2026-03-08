import React, { useState } from 'react';
import { Save, RefreshCw, Shield, Clock, BarChart2 } from 'lucide-react';

export default function ConfigPanel() {
  const [config, setConfig] = useState({
    riskPerTrade: 3,
    dailyMaxLoss: 5,
    rrRatio: 2,
    londonStart: 7,
    londonEnd: 16,
    magicNumber: 777888,
    login: '',
    password: '',
    server: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setConfig({
      ...config,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    // In a real app, this would write to config.py via API
    alert("Configuration saved! (Simulation)");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-emerald-500/10 rounded-lg">
            <Shield className="w-5 h-5 text-emerald-500" />
          </div>
          <div>
            <h3 className="text-lg font-medium text-white">Risk Management</h3>
            <p className="text-sm text-zinc-400">Configure your risk parameters and safety limits.</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-300">Risk Per Trade (%)</label>
            <input 
              type="number" 
              name="riskPerTrade"
              value={config.riskPerTrade}
              onChange={handleChange}
              className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-300">Daily Max Loss (%)</label>
            <input 
              type="number" 
              name="dailyMaxLoss"
              value={config.dailyMaxLoss}
              onChange={handleChange}
              className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-300">Risk/Reward Ratio</label>
            <input 
              type="number" 
              name="rrRatio"
              value={config.rrRatio}
              onChange={handleChange}
              className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-300">Magic Number</label>
            <input 
              type="number" 
              name="magicNumber"
              value={config.magicNumber}
              onChange={handleChange}
              className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-blue-500/10 rounded-lg">
            <Clock className="w-5 h-5 text-blue-500" />
          </div>
          <div>
            <h3 className="text-lg font-medium text-white">Session Settings</h3>
            <p className="text-sm text-zinc-400">Define trading hours (UTC).</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-300">London Start (Hour UTC)</label>
            <input 
              type="number" 
              name="londonStart"
              value={config.londonStart}
              onChange={handleChange}
              className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-300">London End (Hour UTC)</label>
            <input 
              type="number" 
              name="londonEnd"
              value={config.londonEnd}
              onChange={handleChange}
              className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-purple-500/10 rounded-lg">
            <BarChart2 className="w-5 h-5 text-purple-500" />
          </div>
          <div>
            <h3 className="text-lg font-medium text-white">Broker Connection</h3>
            <p className="text-sm text-zinc-400">MT5 Login Credentials.</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-300">Login ID</label>
            <input 
              type="text" 
              name="login"
              value={config.login}
              onChange={handleChange}
              placeholder="12345678"
              className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500 transition-colors"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-300">Password</label>
            <input 
              type="password" 
              name="password"
              value={config.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500 transition-colors"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-300">Server</label>
            <input 
              type="text" 
              name="server"
              value={config.server}
              onChange={handleChange}
              placeholder="MetaQuotes-Demo"
              className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500 transition-colors"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-4">
        <button 
          onClick={() => setConfig({
            riskPerTrade: 3,
            dailyMaxLoss: 5,
            rrRatio: 2,
            londonStart: 7,
            londonEnd: 16,
            magicNumber: 777888,
            login: '',
            password: '',
            server: ''
          })}
          className="px-6 py-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors flex items-center gap-2"
        >
          <RefreshCw className="w-4 h-4" /> Reset
        </button>
        <button 
          onClick={handleSave}
          className="px-6 py-2 rounded-lg bg-emerald-500 text-black font-medium hover:bg-emerald-400 transition-colors flex items-center gap-2"
        >
          <Save className="w-4 h-4" /> Save Configuration
        </button>
      </div>
    </div>
  );
}
