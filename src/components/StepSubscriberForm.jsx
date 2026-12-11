/** Renders subscriber details and field-level validation messages. */
import { useState } from 'react';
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
const MAX_EMAIL_LENGTH = 255;

// 1. Main Container Component
/** Renders subscriber details and field-level validation messages. */
export function StepSubscriberForm({
  formData,
  allergyOptions,
  isSubmitting,
  submitError,
  fieldErrors = {},
  onInputChange,
  onEditPlan,
  onBack,
}) {
  return (
    <div className="space-y-5">
      <SubscriberFormHeader />
      <PlanSummaryBanner
        formData={formData}
        allergyOptions={allergyOptions}
        onEditPlan={onEditPlan}
      />
      <SubscriberFields formData={formData} fieldErrors={fieldErrors} onInputChange={onInputChange} />
      <SubscriberSubmitFallback submitError={submitError} fieldErrors={fieldErrors} />
      <FormNavigationActions
        isSubmitting={isSubmitting}
        onBack={onBack}
      />
    </div>
  );
}

/** Renders the subscriber form heading and instructions. */
function SubscriberFormHeader() {
  return (
    <div>
      <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
        Where should we send your menu?
      </h1>
      <p className="text-sm text-slate-500 mt-1">
        Review your selections and enter your contact details.
      </p>
    </div>
  );
}

/** Renders all subscriber identity fields with independent errors. */
function SubscriberFields({ formData, fieldErrors, onInputChange }) {
  return (
    <>
      <SubscriberNameFields
        formData={formData}
        fieldErrors={fieldErrors}
        onInputChange={onInputChange}
      />
      <SubscriberEmailField
        email={formData.email}
        fieldError={fieldErrors.email}
        onInputChange={onInputChange}
      />
    </>
  );
}

/** Renders general submit errors only when no field error exists. */
function SubscriberSubmitFallback({ submitError, fieldErrors }) {
  if (!submitError || Object.keys(fieldErrors).length > 0) return null;
  return <GeneralSubmitError message={submitError} />;
}

// 2. Plan Summary Card
/** Summarizes the selected plan and schedule. */
function PlanSummaryBanner({ formData, allergyOptions, onEditPlan }) {
  const { calorie_target, allergies, days } = formData.preferences;
  const allergyText = formatAllergyLabels(allergies, allergyOptions);
  return (
    <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 flex items-start justify-between gap-3 text-xs">
      <PlanSummaryDetails
        formData={formData}
        calorieTarget={calorie_target}
        days={days}
        allergyText={allergyText}
      />
      <EditPlanButton onEditPlan={onEditPlan} />
    </div>
  );
}

/** Renders the selected plan details in the summary banner. */
function PlanSummaryDetails({ formData, calorieTarget, days, allergyText }) {
  return (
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
          {calorieTarget.min}–{calorieTarget.max} kcal
        </span>
      </div>
      <div className="text-slate-600">
        Allergies:{' '}
        <span className="font-semibold text-slate-800">{allergyText}</span>
      </div>
    </div>
  );
}

/** Renders the plan summary edit action. */
function EditPlanButton({ onEditPlan }) {
  return (
    <button
      type="button"
      onClick={onEditPlan}
      className="text-emerald-600 hover:text-emerald-700 font-bold shrink-0 cursor-pointer"
    >
      Edit
    </button>
  );
}

// 3. Name Inputs + Progressive Disclosure
/** Renders first and last name fields with independent errors. */
function SubscriberNameFields({ formData, fieldErrors, onInputChange }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <SubscriberTextField
          name="first_name"
          label="First Name"
          value={formData.first_name}
          placeholder="Jack"
          error={fieldErrors.first_name}
          onInputChange={onInputChange}
        />
        <SubscriberTextField
          name="last_name"
          label="Last Name"
          value={formData.last_name}
          placeholder="Smith"
          error={fieldErrors.last_name}
          onInputChange={onInputChange}
        />
      </div>
      <SubscriberExtraNames formData={formData} onInputChange={onInputChange} />
    </div>
  );
}

/** Renders one subscriber text field with an optional field error. */
function SubscriberTextField({ name, label, value, placeholder, error, onInputChange }) {
  return (
    <div>
      <label htmlFor={name} className="block text-xs font-semibold text-slate-700 mb-1">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type="text"
        value={value}
        onChange={onInputChange}
        placeholder={placeholder}
        className={getInputClass(error)}
      />
      {error && <FieldErrorMessage message={error} />}
    </div>
  );
}

/** Renders the progressive middle and preferred name disclosure. */
function SubscriberExtraNames({ formData, onInputChange }) {
  const [showExtraNames, setShowExtraNames] = useState(false);
  return (
    <div>
      <button
        type="button"
        onClick={() => setShowExtraNames((prev) => !prev)}
        className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:text-emerald-700 cursor-pointer"
      >
        {showExtraNames ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        {showExtraNames ? 'Hide middle or preferred name' : '+ Add middle or preferred name'}
      </button>
      {showExtraNames && (
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
          <SubscriberTextField name="middle_name" label="Middle Name" value={formData.middle_name}
            placeholder="Avery" onInputChange={onInputChange} />
          <SubscriberTextField name="preferred_name" label="Preferred Name" value={formData.preferred_name}
            placeholder="Jackie" onInputChange={onInputChange} />
        </div>
      )}
    </div>
  );
}

// 4. Email Input & Error Alert
/** Renders the subscriber email field and optional field error. */
function SubscriberEmailField({ email, fieldError, onInputChange }) {
  return (
    <div>
      <EmailFieldLabel emailLength={email.length} />
      <EmailInput email={email} fieldError={fieldError} onInputChange={onInputChange} />
      {fieldError && <FieldErrorMessage message={fieldError} />}
    </div>
  );
}

/** Renders the email label and character count. */
function EmailFieldLabel({ emailLength }) {
  return (
    <div className="flex items-center justify-between mb-1">
      <label htmlFor="email" className="block text-xs font-semibold text-slate-700">
        Email Address <span className="text-rose-500">*</span>
      </label>
      <span className="text-[11px] text-slate-400">{emailLength}/255</span>
    </div>
  );
}

/** Renders the controlled email input with its validation border. */
function EmailInput({ email, fieldError, onInputChange }) {
  const borderClass = fieldError
    ? 'border-rose-400 bg-rose-50/40 focus:ring-rose-400/30'
    : 'border-slate-200 bg-slate-50/50 focus:ring-emerald-500/30 focus:border-emerald-500';
  return (
    <div className="relative">
      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
      <input
        id="email"
        name="email"
        type="email"
        required
        maxLength={MAX_EMAIL_LENGTH}
        value={email}
        onChange={onInputChange}
        placeholder="jackSmith456@example.com"
        className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm focus:bg-white focus:outline-none focus:ring-2 ${borderClass}`}
      />
    </div>
  );
}

// 5. Footer Navigation Buttons
/** Renders back and submit actions for the subscriber step. */
function FormNavigationActions({ isSubmitting, onBack }) {
  return (
    <div className="pt-2 flex items-center justify-between gap-3">
      <BackNavigationButton onBack={onBack} />
      <SubmitNavigationButton isSubmitting={isSubmitting} />
    </div>
  );
}

/** Renders the subscriber-step back action. */
function BackNavigationButton({ onBack }) {
  return (
    <button
      type="button"
      onClick={onBack}
      className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-sm transition-colors cursor-pointer"
    >
      <ArrowLeft className="w-4 h-4" />
      Back
    </button>
  );
}

/** Renders the subscriber-step submit action. */
function SubmitNavigationButton({ isSubmitting }) {
  return (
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
  );
}

// Helper: Resolves allergy IDs into readable labels without nested ternaries
/** Formats allergy IDs for the plan summary. */
function formatAllergyLabels(allergies, allergyOptions) {
  if (!allergies?.length) return 'None';

  const labels = allergyOptions
    .filter((opt) => allergies.includes(opt.id))
    .map((opt) => opt.label);

  return labels.length > 0 ? labels.join(', ') : allergies.join(', ');
}

/** Builds the input border classes for field-level validation. */
function getInputClass(fieldError) {
  if (fieldError) {
    return `${INPUT_BASE_CLASS} border-rose-400 bg-rose-50/40`;
  }
  return INPUT_BASE_CLASS;
}

/** Renders a field error as text without interpreting markup. */
function FieldErrorMessage({ message }) {
  return (
    <div className="mt-2 text-xs text-rose-700 flex items-center gap-1.5">
      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
      <span>{message}</span>
    </div>
  );
}

/** Renders an unrelated API failure as a form-level fallback. */
function GeneralSubmitError({ message }) {
  return (
    <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs text-rose-700 flex items-center gap-1.5">
      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
      <span>{message}</span>
    </div>
  );
}
