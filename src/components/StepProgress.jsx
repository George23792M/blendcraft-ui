import React from 'react';

const STEPS = [
    { num: 1, title: '1. Plan & Calories', label: '1. Plan, Schedule & Calories' },
    { num: 2, title: '2. Allergies', label: '2. Allergies & Dietary Flags' },
    { num: 3, title: '3. Details', label: '3. Subscriber Details' },
];

export function StepProgress({ currentStep, onNavigate }) {
    const activeMeta = STEPS.find((s) => s.num === currentStep);

    return (
        <div className="bg-slate-50/70 border-b border-slate-100 p-6 sm:p-8">
            <div className="flex items-center justify-between text-xs font-bold mb-3">
                <span className="text-slate-500 uppercase tracking-wider">
                    Step {currentStep} of 3
                </span>
                <span className="text-emerald-600">{activeMeta?.label}</span>
            </div>

            <div className="grid grid-cols-3 gap-2">
                {STEPS.map((tab) => {
                    const isActive = currentStep === tab.num;
                    const isCompleted = currentStep > tab.num;

                    return (
                        <button
                            key={tab.num}
                            type="button"
                            onClick={() => onNavigate(tab.num)}
                            className="text-left group cursor-pointer focus:outline-none"
                        >
                            <div
                                className={`h-2 rounded-full transition-colors duration-300 ${isActive || isCompleted
                                    ? 'bg-emerald-500'
                                    : 'bg-slate-200 group-hover:bg-slate-300'
                                    }`}

                            />
                            <span
                                className={`block mt-1.5 text-[11px] font-semibold truncate ${isActive
                                    ? 'text-emerald-700'
                                    : isCompleted
                                        ? 'text-slate-700'
                                        : 'text-slate-400 group-hover:text-slate-600'
                                    }`}

                            >
                                {tab.title}
                            </span>
                        </button>
                    );

                })}
            </div>
        </div>
    );
}