import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
} from 'lucide-react';

import {
  AlertCircle,
  ChevronUp,
  Loader2,
  Mail,
} from 'lucide-react';

const INPUT_BASE_CLASS =
  'w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500';

// 1. Main Container Component
export function StepSubscriberForm({
  formData,
  allergyOptions,
  isSubmitting,
  submitError,
  onInputChange,
  onEditPlan,
  onBack,
}) {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
          Where should we send your menu?
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Review your selections and enter your contact details.
        </p>
      </div>

      <PlanSummaryBanner
        formData={formData}
        allergyOptions={allergyOptions}
        onEditPlan={onEditPlan}
      />

      <SubscriberNameFields
        formData={formData}
        onInputChange={onInputChange}
      />

      <SubscriberEmailField
        email={formData.email}
        submitError={submitError}
        onInputChange={onInputChange}
      />

      <FormNavigationActions
        isSubmitting={isSubmitting}
        onBack={onBack}
      />
    </div>
  );
}

// 2. Plan Summary Card
function PlanSummaryBanner({ formData, allergyOptions, onEditPlan }) {
  const { calorie_target, allergies, days } = formData.preferences;
  const allergyText = formatAllergyLabels(allergies, allergyOptions);

  return (
    <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 flex items-start justify-between gap-3 text-xs">
      <div className="space-y-1.5">
        <div className="font-bold text-slate-900">
          {formData.plan_name} • {days} days/week
        </div>
        <div className="text-slate-600">
          Schedule:{' '}
          <span className="font-semibold text-slate-800">
            {formData.start_date} → {formData.end_date}
          </span>
        </div>
        <div className="text-slate-600">
          Calories:{' '}
          <span className="font-semibold text-slate-800">
            {calorie_target.min}–{calorie_target.max} kcal
          </span>
        </div>
        <div className="text-slate-600">
          Allergies:{' '}
          <span className="font-semibold text-slate-800">{allergyText}</span>
        </div>
      </div>

      <button
        type="button"
        onClick={onEditPlan}
        className="text-emerald-600 hover:text-emerald-700 font-bold shrink-0 cursor-pointer"
      >
        Edit
      </button>
    </div>
  );
}

// 3. Name Inputs + Progressive Disclosure
function SubscriberNameFields({ formData, onInputChange }) {
  const [showExtraNames, setShowExtraNames] = useState(false);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor="first_name" className="block text-xs font-semibold text-slate-700 mb-1">
            First Name
          </label>
          <input
            id="first_name"
            name="first_name"
            type="text"
            value={formData.first_name}
            onChange={onInputChange}
            placeholder="Jack"
            className={INPUT_BASE_CLASS}
          />
        </div>

        <div>
          <label htmlFor="last_name" className="block text-xs font-semibold text-slate-700 mb-1">
            Last Name
          </label>
          <input
            id="last_name"
            name="last_name"
            type="text"
            value={formData.last_name}
            onChange={onInputChange}
            placeholder="Smith"
            className={INPUT_BASE_CLASS}
          />
        </div>
      </div>

      <div>
        <button
          type="button"
          onClick={() => setShowExtraNames((prev) => !prev)}
          className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:text-emerald-700 cursor-pointer"
        >
          {showExtraNames ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" />
              Hide middle or preferred name
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" />+ Add middle or preferred name
            </>
          )}
        </button>

        {showExtraNames && (
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div>
              <label htmlFor="middle_name" className="block text-xs font-semibold text-slate-700 mb-1">
                Middle Name
              </label>
              <input
                id="middle_name"
                name="middle_name"
                type="text"
                value={formData.middle_name}
                onChange={onInputChange}
                placeholder="Avery"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
              />
            </div>

            <div>
              <label htmlFor="preferred_name" className="block text-xs font-semibold text-slate-700 mb-1">
                Preferred Name
              </label>
              <input
                id="preferred_name"
                name="preferred_name"
                type="text"
                value={formData.preferred_name}
                onChange={onInputChange}
                placeholder="Jackie"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// 4. Email Input & Error Alert
function SubscriberEmailField({ email, submitError, onInputChange }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <label htmlFor="email" className="block text-xs font-semibold text-slate-700">
          Email Address <span className="text-rose-500">*</span>
        </label>
        <span className="text-[11px] text-slate-400">{email.length}/255</span>
      </div>

      <div className="relative">
        <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          id="email"
          name="email"
          type="email"
          required
          maxLength={255}
          value={email}
          onChange={onInputChange}
          placeholder="jackSmith456@example.com"
          className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm focus:bg-white focus:outline-none focus:ring-2 ${
            submitError
              ? 'border-rose-400 bg-rose-50/40 focus:ring-rose-400/30'
              : 'border-slate-200 bg-slate-50/50 focus:ring-emerald-500/30 focus:border-emerald-500'
          }`}
        />
      </div>

      {submitError && (
        <div className="mt-2 rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs text-rose-700 flex items-center gap-1.5">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{submitError}</span>
        </div>
      )}
    </div>
  );
}

// 5. Footer Navigation Buttons
function FormNavigationActions({ isSubmitting, onBack }) {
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
        type="submit"
        disabled={isSubmitting}
        className="flex-1 py-3.5 px-6 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-sm shadow-emerald-500/20 disabled:opacity-70 transition-all flex items-center justify-center gap-2 cursor-pointer"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Registering Subscription...
          </>
        ) : (
          <>
            Complete Subscription
            <Check className="w-4 h-4" />
          </>
        )}
      </button>
    </div>
  );
}

// Helper: Resolves allergy IDs into readable labels without nested ternaries
function formatAllergyLabels(allergies, allergyOptions) {
  if (!allergies?.length) return 'None';

  const labels = allergyOptions
    .filter((opt) => allergies.includes(opt.id))
    .map((opt) => opt.label);

  return labels.length > 0 ? labels.join(', ') : allergies.join(', ');
}
