import React from 'react';
import { Server, Terminal, Shield, Globe } from 'lucide-react';

export default function DeploymentGuide() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8">
        <h2 className="text-2xl font-bold text-white mb-4">Deployment Guide</h2>
        <p className="text-zinc-400 mb-8">
          Follow these steps to deploy your Institutional MT5 Bot to a VPS for 24/7 trading.
        </p>

        <div className="space-y-8">
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
              <Server className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <h3 className="text-lg font-medium text-white mb-2">1. Acquire a Windows VPS</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-3">
                Since MetaTrader 5 is a Windows application, you need a Windows VPS for reliable execution.
                Recommended providers: AWS EC2 (Windows Server), Contabo, or specialized Forex VPS providers.
              </p>
              <ul className="list-disc list-inside text-zinc-500 text-sm space-y-1">
                <li>Minimum Specs: 2 vCPU, 4GB RAM</li>
                <li>Location: Close to your broker's server (London/NY) for low latency</li>
              </ul>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center border border-purple-500/20">
              <Terminal className="w-5 h-5 text-purple-500" />
            </div>
            <div>
              <h3 className="text-lg font-medium text-white mb-2">2. Install Environment</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-3">
                On your VPS, install Python and the required libraries.
              </p>
              <div className="bg-black rounded-lg p-4 border border-zinc-800 font-mono text-sm text-zinc-300">
                <p># Install Python 3.9+</p>
                <p># Open Command Prompt and run:</p>
                <p className="text-emerald-500 mt-2">pip install MetaTrader5 pandas numpy</p>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
              <Globe className="w-5 h-5 text-emerald-500" />
            </div>
            <div>
              <h3 className="text-lg font-medium text-white mb-2">3. Configure MT5 Terminal</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-3">
                Install your broker's MT5 terminal on the VPS.
              </p>
              <ul className="list-disc list-inside text-zinc-500 text-sm space-y-1">
                <li>Log in to your trading account</li>
                <li>Enable "Algo Trading" in the toolbar</li>
                <li>Go to Tools &gt; Options &gt; Expert Advisors and allow "WebRequest" if using news filters</li>
              </ul>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center border border-amber-500/20">
              <Shield className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <h3 className="text-lg font-medium text-white mb-2">4. Run the Bot</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-3">
                Copy all the python files from the "Code" tab to a folder on your VPS.
              </p>
              <div className="bg-black rounded-lg p-4 border border-zinc-800 font-mono text-sm text-zinc-300">
                <p>cd C:\path\to\bot</p>
                <p className="text-emerald-500">python main.py</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
