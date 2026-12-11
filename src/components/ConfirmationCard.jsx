
import React from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';

export function ConfirmationCard({ payload, response, onReset }) {
  const welcomeName =
    payload.preferred_name || payload.first_name || 'Friend';

  return (
    <div className="p-6 sm:p-10 text-center space-y-6">
      <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
        <CheckCircle2 className="w-9 h-9" />
      </div>

      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold tracking-wide">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          {response.data?.subscription_status || 'ACTIVE'}
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Welcome to BlendCraft, {welcomeName}!
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          {response.message} for{' '}
          <span className="font-semibold text-slate-900">{payload.email}</span>.
        </p>
      </div>

      <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-5 text-left text-xs space-y-3">
        <div className="flex items-center justify-between pb-2.5 border-b border-slate-200/70">
          <span className="text-slate-500">Plan & Schedule</span>
          <span className="font-bold text-slate-900">
            {payload.plan_name} ({payload.preferences.days} days)
          </span>
        </div>

        <div className="flex items-center justify-between pb-2.5 border-b border-slate-200/70">
          <span className="text-slate-500">Dates</span>
          <span className="font-semibold text-slate-800">
            {payload.start_date} → {payload.end_date}
          </span>
        </div>

        <div className="flex items-center justify-between pb-2.5 border-b border-slate-200/70">
          <span className="text-slate-500">Subscription ID</span>
          <span className="font-mono text-[11px] text-slate-700">
            {response.data?.subscription_id}
          </span>
        </div>

        <div className="flex items-center justify-between pb-2.5 border-b border-slate-200/70">
          <span className="text-slate-500">Customer ID</span>
          <span className="font-mono text-[11px] text-slate-700">
            {response.data?.customer_id}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-slate-500">Preference ID</span>
          <span className="font-mono text-[11px] text-slate-700">
            {response.data?.preference_id}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors cursor-pointer"
      >
        <RotateCcw className="w-4 h-4" />
        Register Another Subscription
      </button>
    </div>
  );
}