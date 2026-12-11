import React from 'react';
import { Leaf } from 'lucide-react';

export function Header() {
    return (
        <header className="max-w-xl w-full mx-auto flex items-center justify-between mb-6">
            <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-500 text-white flex items-center justify-center shadow-sm shadow-emerald-500/20">
                    <Leaf className="w-5 h-5" />
                </div>
                <span className="text-lg font-extrabold tracking-tight text-slate-900">
                    BlendCraft
                </span>
            </div>
            <span className="text-xs font-semibold text-slate-400">
                Weekly Smoothie Menus
            </span>
        </header>
    );
}