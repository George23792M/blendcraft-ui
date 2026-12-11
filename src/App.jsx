/** Composes the subscription wizard and confirmation experience. */
import { useAllergyOptions } from './hooks/useAllergyOptions';
import { useSubscriptionForm } from './hooks/useSubscriptionForm';
import { Header } from './components/Header';
import { StepProgress } from './components/StepProgress';
import { StepPlanSchedule } from './components/StepPlanSchedule';
import { StepAllergies } from './components/StepAllergies';
import { StepSubscriberForm } from './components/StepSubscriberForm';
import { ConfirmationCard } from './components/ConfirmationCard';

/** Composes the subscription wizard and confirmation experience. */
export default function App() {
  const allergies = useAllergyOptions();
  const form = useSubscriptionForm();
  return <AppLayout form={form} allergies={allergies} />;
}

/** Provides the shared page shell for wizard and confirmation views. */
function AppLayout({ form, allergies }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-between py-6 px-4 sm:px-6">
      <Header />
      <main className="max-w-xl w-full mx-auto my-auto">
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200/80 overflow-hidden">
          <SubscriptionContent form={form} allergies={allergies} />
        </div>
      </main>
      <footer className="max-w-xl w-full mx-auto text-center mt-6 text-xs text-slate-400">
        BlendCraft • Personalized Weekly Smoothie Menus
      </footer>
    </div>
  );
}

/** Selects the confirmation or active subscription step view. */
function SubscriptionContent({ form, allergies }) {
  if (form.apiResponse) {
    return (
      <ConfirmationCard
        payload={form.submittedPayload}
        response={form.apiResponse}
        onReset={form.resetForm}
      />
    );
  }
  return <SubscriptionWizard form={form} allergies={allergies} />;
}

/** Renders the progress indicator and active step form. */
function SubscriptionWizard({ form, allergies }) {
  return (
    <>
      <StepProgress currentStep={form.step} onNavigate={form.goToStep} />
      <form onSubmit={form.submitForm} noValidate className="p-6 sm:p-8">
        <SubscriptionStep form={form} allergies={allergies} />
      </form>
    </>
  );
}

/** Dispatches the active subscription wizard step. */
function SubscriptionStep({ form, allergies }) {
  if (form.step === 1) return <PlanScheduleStep form={form} />;
  if (form.step === 2) return <AllergyStep form={form} allergies={allergies} />;
  if (form.step === 3) return <SubscriberStep form={form} allergies={allergies} />;
  return null;
}

/** Renders Step 1 plan and schedule inputs. */
function PlanScheduleStep({ form }) {
  return (
    <StepPlanSchedule
      formData={form.formData}
      error={form.step1Error}
      onSelectPlan={form.selectPlan}
      onDateChange={form.updateDate}
      onSelectCaloriePreset={form.selectCaloriePreset}
      onCalorieNumberChange={form.updateCalorieNumber}
      onNext={() => form.goToStep(2)}
    />
  );
}

/** Renders Step 2 allergy preferences. */
function AllergyStep({ form, allergies }) {
  return (
    <StepAllergies
      preferences={form.formData.preferences}
      allergyOptions={allergies.allergyOptions}
      isLoadingAllergies={allergies.isLoadingAllergies}
      allergyLoadError={allergies.allergyLoadError}
      onRetryLoadAllergies={allergies.retryLoadAllergies}
      onToggleAllergy={form.toggleAllergy}
      onClearAllergies={form.clearAllergies}
      onBack={() => form.goToStep(1)}
      onNext={() => form.goToStep(3)}
    />
  );
}

/** Renders Step 3 subscriber details. */
function SubscriberStep({ form, allergies }) {
  return (
    <StepSubscriberForm
      formData={form.formData}
      allergyOptions={allergies.allergyOptions}
      isSubmitting={form.isSubmitting}
      submitError={form.submitError}
      fieldErrors={form.fieldErrors}
      onInputChange={form.updateCustomerInput}
      onEditPlan={() => form.goToStep(1)}
      onBack={() => form.goToStep(2)}
    />
  );
}
