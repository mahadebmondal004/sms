import React from 'react';
import { DollarSign, Check, Clock, ShieldCheck } from 'lucide-react';

export default function DayBookLedger({
  transactions,
  dayClosed,
  setDayClosed
}) {
  return (
    <div className="space-y-8">
      {/* Quick cash counters */}
      <div className="grid grid-cols-3 gap-6">
        <div className="glass-panel p-6 border-slate-850 relative overflow-hidden">
          <div className="absolute right-3 top-3 opacity-10"><DollarSign className="w-16 h-16 text-emerald-400" /></div>
          <span className="text-xs text-slate-400 font-semibold uppercase">Digital Gateways Received</span>
          <h3 className="text-3xl font-bold mt-2 text-white">$1,500.00</h3>
          <span className="text-[10px] text-emerald-400 font-medium block mt-1">Gateway API settled</span>
        </div>
        <div className="glass-panel p-6 border-slate-850 relative overflow-hidden">
          <div className="absolute right-3 top-3 opacity-10"><DollarSign className="w-16 h-16 text-amber-400" /></div>
          <span className="text-xs text-slate-400 font-semibold uppercase">Physical Cash Counter</span>
          <h3 className="text-3xl font-bold mt-2 text-white">$480.00</h3>
          <span className="text-[10px] text-slate-400 block mt-1">Counter balance logged</span>
        </div>
        <div className="glass-panel p-6 border-slate-850 relative overflow-hidden">
          <div className="absolute right-3 top-3 opacity-10"><Clock className="w-16 h-16 text-amber-400" /></div>
          <span className="text-xs text-slate-400 font-semibold uppercase">Day Closure Status</span>
          <h3 className={`text-3xl font-bold mt-2 ${dayClosed ? 'text-emerald-400' : 'text-amber-400'}`}>
            {dayClosed ? 'Balanced & Closed' : 'Open Collection'}
          </h3>
          <span className="text-[10px] text-slate-400 block mt-1">Requires dual-admin approval</span>
        </div>
      </div>

      {/* Day Book Tables */}
      <div className="grid grid-cols-3 gap-8">
        {/* Transactions Ledger */}
        <div className="col-span-2 glass-panel p-6 border-slate-850">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-100">Day Book Collections Log</h3>
              <p className="text-xs text-slate-400 mt-1">Real-time ledger updates for active collections in this campus branch.</p>
            </div>

            {!dayClosed ? (
              <button 
                onClick={() => { setDayClosed(true); alert('Day Closure successfully balanced! Collection counter locked.'); }}
                className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition flex items-center gap-1 shadow-md shadow-emerald-600/10"
              >
                <Check className="w-4 h-4" /> Run Day Closure
              </button>
            ) : (
              <button 
                onClick={() => setDayClosed(false)}
                className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold px-4 py-2.5 rounded-xl transition"
              >
                Reset Ledger Status
              </button>
            )}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                  <th className="pb-3">Voucher No</th>
                  <th className="pb-3">Category Head</th>
                  <th className="pb-3">Receipt Type</th>
                  <th className="pb-3">Method</th>
                  <th className="pb-3 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {transactions.map((tx, idx) => (
                  <tr key={idx} className="hover:bg-slate-900/30">
                    <td className="py-4 font-mono font-semibold text-slate-300">{tx.voucher}</td>
                    <td className="py-4">
                      <p className="font-semibold text-slate-200">{tx.category}</p>
                      <span className="text-[10px] text-slate-500 font-mono">{tx.date}</span>
                    </td>
                    <td className="py-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${tx.type === 'credit' ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-900' : 'bg-rose-950/60 text-rose-400 border border-rose-900'}`}>
                        {tx.type === 'credit' ? 'Collection' : 'Expense'}
                      </span>
                    </td>
                    <td className="py-4 text-slate-400">{tx.method}</td>
                    <td className={`py-4 text-right font-bold ${tx.type === 'credit' ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {tx.type === 'credit' ? '+' : '-'}${tx.amount.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Day Closure Diagnostic Panel */}
        <div className="space-y-6">
          <div className="glass-panel p-6 border-slate-850">
            <h4 className="font-bold text-slate-200 flex items-center gap-2 mb-3">
              <Clock className="w-5 h-5 text-amber-400" /> Day Closure Auditing
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Day Closure prevents backend modification of transactions after the cashier shuts down operations. Double-booking check blocks manual backdating.
            </p>
            
            <div className="space-y-2 border-t border-slate-800 pt-4 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Opening Balance:</span>
                <span className="font-semibold text-slate-200">$0.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Total Credits:</span>
                <span className="font-semibold text-emerald-400">+$1,980.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Total Debits:</span>
                <span className="font-semibold text-rose-400">-$950.00</span>
              </div>
              <div className="flex justify-between border-t border-slate-800 pt-2 font-bold text-sm">
                <span className="text-slate-200">Cash-in-hand:</span>
                <span className="text-amber-400">$1,030.00</span>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 border-slate-850 bg-gradient-to-br from-slate-900/60 to-amber-950/15">
            <h4 className="font-bold text-slate-200 flex items-center gap-2 mb-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" /> Auto Verification
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Double-check all records with local banks before shutting down operations for cashier safety.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
