import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { equityData, activeTrades, recentNews } from '../lib/mockData';
import { ArrowUpRight, ArrowDownRight, TrendingUp, Activity, DollarSign, AlertTriangle } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-zinc-400 text-sm">Total Equity</span>
            <DollarSign className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-mono font-bold text-white">$10,750.00</div>
          <div className="text-emerald-500 text-xs flex items-center mt-1">
            <ArrowUpRight className="w-3 h-3 mr-1" /> +7.5%
          </div>
        </div>
        
        <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-zinc-400 text-sm">Daily P&L</span>
            <TrendingUp className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-mono font-bold text-white">+$150.00</div>
          <div className="text-emerald-500 text-xs flex items-center mt-1">
            <ArrowUpRight className="w-3 h-3 mr-1" /> +1.4%
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-zinc-400 text-sm">Active Trades</span>
            <Activity className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-2xl font-mono font-bold text-white">2</div>
          <div className="text-zinc-500 text-xs mt-1">Exposure: 6%</div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-zinc-400 text-sm">Drawdown</span>
            <AlertTriangle className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-mono font-bold text-white">1.2%</div>
          <div className="text-zinc-500 text-xs mt-1">Max allowed: 5%</div>
        </div>
      </div>

      {/* Main Chart */}
      <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl">
        <h3 className="text-lg font-medium text-white mb-6">Equity Curve</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={equityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
              <XAxis 
                dataKey="date" 
                stroke="#666" 
                tick={{fill: '#666', fontSize: 12}} 
                tickLine={false}
                axisLine={false}
              />
              <YAxis 
                stroke="#666" 
                tick={{fill: '#666', fontSize: 12}} 
                tickLine={false}
                axisLine={false}
                domain={['auto', 'auto']}
              />
              <Tooltip 
                contentStyle={{backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px'}}
                itemStyle={{color: '#fff'}}
              />
              <Line 
                type="monotone" 
                dataKey="equity" 
                stroke="#10b981" 
                strokeWidth={2} 
                dot={false} 
                activeDot={{r: 6, fill: '#10b981'}}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Trades */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
          <div className="p-4 border-b border-zinc-800 flex justify-between items-center">
            <h3 className="font-medium text-white">Active Positions</h3>
            <span className="text-xs bg-emerald-500/10 text-emerald-500 px-2 py-1 rounded-full">Live</span>
          </div>
          <div className="p-0">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-zinc-500 uppercase bg-zinc-900/50">
                <tr>
                  <th className="px-4 py-3">Symbol</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Entry</th>
                  <th className="px-4 py-3">Current</th>
                  <th className="px-4 py-3 text-right">Profit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {activeTrades.map((trade) => (
                  <tr key={trade.id} className="hover:bg-zinc-800/50 transition-colors">
                    <td className="px-4 py-3 font-medium text-white">{trade.symbol}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        trade.type === 'BUY' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'
                      }`}>
                        {trade.type}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-zinc-400">{trade.entry}</td>
                    <td className="px-4 py-3 text-white">{trade.current}</td>
                    <td className={`px-4 py-3 text-right font-mono ${trade.profit >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                      {trade.profit >= 0 ? '+' : ''}{trade.profit}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* News Feed */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
          <div className="p-4 border-b border-zinc-800 flex justify-between items-center">
            <h3 className="font-medium text-white">Economic Calendar</h3>
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-1 rounded-full">Today</span>
          </div>
          <div className="p-4 space-y-3">
            {recentNews.map((news, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-black/20 rounded-lg border border-zinc-800/50">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-zinc-500 text-xs">{news.time}</span>
                  <span className="text-sm text-zinc-200">{news.event}</span>
                </div>
                <span className={`text-xs px-2 py-1 rounded font-medium ${
                  news.impact === 'High' ? 'bg-red-500/10 text-red-500' : 
                  news.impact === 'Medium' ? 'bg-amber-500/10 text-amber-500' : 
                  'bg-blue-500/10 text-blue-500'
                }`}>
                  {news.impact}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
