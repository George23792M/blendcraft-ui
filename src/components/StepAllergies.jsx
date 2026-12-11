import React from 'react';
import { Check, ArrowLeft, ArrowRight, ShieldAlert, RefreshCw } from 'lucide-react';

const DIETARY_FLAG_CONFIG = [
  { key: 'nut_free', label: 'Nut-Free' },
  { key: 'gluten_free', label: 'Gluten-Free' },
  { key: 'dairy_free', label: 'Dairy-Free' },
  { key: 'soy_free', label: 'Soy-Free' },
];

// 1. Main Container Component
export function StepAllergies({
  preferences,
  allergyOptions,
  isLoadingAllergies,
  allergyLoadError,
  onRetryLoadAllergies,
  onToggleAllergy,
  onClearAllergies,
  onBack,
  onNext,
}) {
  const { allergies } = preferences;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
          Any allergies or dietary exclusions?
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Select ingredients to exclude. Your dietary safety flags update automatically.
        </p>
      </div>

      {allergyLoadError && (
        <AllergyLoadWarning
          error={allergyLoadError}
          onRetry={onRetryLoadAllergies}
        />
      )}

      <AllergenSelectionGrid
        isLoading={isLoadingAllergies}
        options={allergyOptions}
        selectedIds={allergies}
        onToggle={onToggleAllergy}
      />

      <SyncedDietaryFlags
        preferences={preferences}
        onClearAll={onClearAllergies}
      />

      {allergies.length > 0 && (
        <KitchenExclusionSummary
          allergies={allergies}
          allergyOptions={allergyOptions}
        />
      )}

      <StepNavigationActions
        onBack={onBack}
        onNext={onNext}
      />
    </div>
  );
}

// 2. Cached Allergens Warning Banner
function AllergyLoadWarning({ error, onRetry }) {
  return (
    <div className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-xs text-amber-800 flex items-center justify-between gap-2">
      <span>Using cached allergens ({error})</span>
      <button
        type="button"
        onClick={onRetry}
        className="inline-flex items-center gap-1 font-bold text-amber-900 hover:underline cursor-pointer shrink-0"
      >
        <RefreshCw className="w-3 h-3" />
        Retry
      </button>
    </div>
  );
}

// 3. Loading Skeleton & Allergen Toggle Cards
function AllergenSelectionGrid({ isLoading, options, selectedIds, onToggle }) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-3">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div
            key={n}
            className="h-14 rounded-2xl bg-slate-100 animate-pulse border border-slate-200/60"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3">
      {options.map((allergy) => {
        const isSelected = selectedIds.includes(allergy.id);

        return (
          <button
            key={allergy.id}
            type="button"
            onClick={() => onToggle(allergy.id)}
            className={`p-4 rounded-2xl border-2 text-left transition-all flex items-center justify-between cursor-pointer ${
              isSelected
                ? 'border-emerald-500 bg-emerald-50/60 text-slate-900'
                : 'border-slate-200/90 hover:border-slate-300 text-slate-700 bg-white'
            }`}
          >
            <span className="text-sm font-bold">{allergy.label}</span>
            <span
              className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                isSelected
                  ? 'border-emerald-500 bg-emerald-500 text-white'
                  : 'border-slate-300 bg-slate-50'
              }`}
            >
              {isSelected && <Check className="w-3.5 h-3.5" />}
            </span>
          </button>
        );
      })}
    </div>
  );
}

// 4. Auto-Synced Dietary Flag Badges
function SyncedDietaryFlags({ preferences, onClearAll }) {
  return (
    <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Synced Dietary Flags
        </span>
        <button
          type="button"
          onClick={onClearAll}
          className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 underline underline-offset-2 cursor-pointer"
        >
          No Allergies
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {DIETARY_FLAG_CONFIG.map(({ key, label }) => {
          const isActive = preferences[key];

          return (
            <div
              key={key}
              className={`px-2.5 py-2 rounded-xl border text-center text-xs font-semibold ${
                isActive
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : 'bg-white border-slate-200/80 text-slate-400'
              }`}
            >
              {label}: <span className="font-bold">{isActive ? 'Yes' : 'No'}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// 5. Kitchen Exclusion Alert Banner
function KitchenExclusionSummary({ allergies, allergyOptions }) {
  const exclusionText = formatAllergyLabels(allergies, allergyOptions);

  return (
    <div className="rounded-xl bg-amber-50 border border-amber-200/80 px-4 py-3 text-xs flex items-center gap-2 text-amber-900 font-medium">
      <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" />
      <span>
        Kitchen exclusion list: <strong>{exclusionText}</strong>
      </span>
    </div>
  );
}

// 6. Footer Navigation Buttons
function StepNavigationActions({ onBack, onNext }) {
  return (
    <div className="pt-2 flex items-center justify-between gap-3">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-sm transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <button
        type="button"
        onClick={onNext}
        className="flex-1 py-3.5 px-6 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-sm shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
      >
        Continue to Details
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}

// Helper: Resolves allergy IDs into readable labels
function formatAllergyLabels(allergies, allergyOptions) {
  const labels = allergyOptions
    .filter((opt) => allergies.includes(opt.id))
    .map((opt) => opt.label);

  return labels.length > 0 ? labels.join(', ') : allergies.join(', ');
}
