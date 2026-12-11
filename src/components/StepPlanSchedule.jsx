import React from 'react';
import { Check, ArrowRight, Calendar, AlertCircle, Heart, Leaf, Flame } from 'lucide-react';
import { SMOOTHIE_PLANS, CALORIE_PRESETS } from '../config/subscription';

const PLAN_ICONS = {
    standard: Heart,
    weekday: Leaf,
    protein: Flame,
};

export function StepPlanSchedule({
    formData,
    error,
    onSelectPlan,
    onDateChange,
    onSelectCaloriePreset,
    onCalorieNumberChange,
    onNext,
}) {
    const { calorie_target } = formData.preferences;

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    Choose your plan & schedule
                </h1>
                <p className="text-sm text-slate-500 mt-1">
                    Pick your weekly cadence, subscription dates, and calorie range.
                </p>
            </div>

            {/* Plan Selection */}
            <div className="space-y-3">
                {SMOOTHIE_PLANS.map((plan) => {
                    const isSelected = formData.plan_name === plan.name;
                    const Icon = PLAN_ICONS[plan.id] || Heart;

                    return (
                        <button
                            key={plan.id}
                            type="button"
                            onClick={() => onSelectPlan(plan)}
                            className={`w-full p-4 rounded-2xl border-2 text-left transition-all flex items-center justify-between gap-4 cursor-pointer ${isSelected
                                    ? 'border-emerald-500 bg-emerald-50/50'
                                    : 'border-slate-200/90 hover:border-slate-300 bg-white'
                                }`}
                        >
                            <div className="flex items-start gap-3.5">
                                <div
                                    className={`p-2.5 rounded-xl shrink-0 mt-0.5 ${isSelected ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-600'
                                        }`}
                                >
                                    <Icon className="w-4 h-4" />
                                </div>
                                <div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="font-bold text-sm text-slate-900">{plan.name}</span>
                                        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200/70">
                                            {plan.tag}
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-500 mt-1">{plan.description}</p>
                                </div>
                            </div>

                            <div
                                className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${isSelected
                                        ? 'border-emerald-500 bg-emerald-500 text-white'
                                        : 'border-slate-300'
                                    }`}
                            >
                                {isSelected && <Check className="w-3 h-3" />}
                            </div>
                        </button>
                    );
                })}
            </div>

            {/* Subscription Dates */}
            <div className="space-y-2.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Subscription Dates
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                        <label htmlFor="start_date" className="block text-xs font-semibold text-slate-700 mb-1">
                            Start Date
                        </label>
                        <div className="relative">
                            <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                                id="start_date"
                                name="start_date"
                                type="date"
                                value={formData.start_date}
                                onChange={onDateChange}
                                className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="end_date" className="block text-xs font-semibold text-slate-700 mb-1">
                            End Date
                        </label>
                        <div className="relative">
                            <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                                id="end_date"
                                name="end_date"
                                type="date"
                                min={formData.start_date}
                                value={formData.end_date}
                                onChange={onDateChange}
                                className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Calorie Target */}
            <div className="space-y-3">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Calorie Target (kcal per smoothie)
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {CALORIE_PRESETS.map((preset) => {
                        const isSelected =
                            calorie_target.min === preset.min && calorie_target.max === preset.max;

                        return (
                            <button
                                key={preset.id}
                                type="button"
                                onClick={() => onSelectCaloriePreset(preset)}
                                className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer ${isSelected
                                        ? 'border-emerald-500 bg-emerald-50/50'
                                        : 'border-slate-200/90 hover:border-slate-300 bg-white'
                                    }`}
                            >
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-bold text-slate-900">{preset.label}</span>
                                    {isSelected && <Check className="w-3.5 h-3.5 text-emerald-600" />}
                                </div>
                                <span className="block text-[11px] font-medium text-slate-500 mt-1">
                                    {preset.rangeText}
                                </span>
                            </button>
                        );
                    })}
                </div>

                <div className="grid grid-cols-2 gap-3.5 pt-1">
                    <div>
                        <label htmlFor="calorie_min" className="block text-xs font-semibold text-slate-700 mb-1">
                            Min Calories
                        </label>
                        <input
                            id="calorie_min"
                            type="number"
                            min={0}
                            max={3000}
                            step={25}
                            value={calorie_target.min}
                            onChange={(e) => onCalorieNumberChange('min', e.target.value)}
                            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                        />
                    </div>

                    <div>
                        <label htmlFor="calorie_max" className="block text-xs font-semibold text-slate-700 mb-1">
                            Max Calories
                        </label>
                        <input
                            id="calorie_max"
                            type="number"
                            min={0}
                            max={3000}
                            step={25}
                            value={calorie_target.max}
                            onChange={(e) => onCalorieNumberChange('max', e.target.value)}
                            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                        />
                    </div>
                </div>
            </div>

            {error && (
                <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs text-rose-700 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                </div>
            )}

            <div className="pt-2">
                <button
                    type="button"
                    onClick={onNext}
                    className="w-full py-3.5 px-6 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-sm shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                    Continue to Allergies
                    <ArrowRight className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
}