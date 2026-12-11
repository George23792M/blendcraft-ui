import React from 'react';
import { useAllergyOptions } from './hooks/useAllergyOptions';
import { useSubscriptionForm } from './hooks/useSubscriptionForm';
import { Header } from './components/Header';
import { StepProgress } from './components/StepProgress';
import { StepPlanSchedule } from './components/StepPlanSchedule';
import { StepAllergies } from './components/StepAllergies';
import { StepSubscriberForm } from './components/StepSubscriberForm';
import { ConfirmationCard } from './components/ConfirmationCard';

export default function App() {
  const allergies = useAllergyOptions();
  const form = useSubscriptionForm();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-between py-6 px-4 sm:px-6">
      <Header />

      <main className="max-w-xl w-full mx-auto my-auto">
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200/80 overflow-hidden">
          {form.apiResponse ? (
            <ConfirmationCard
              payload={form.submittedPayload}
              response={form.apiResponse}
              onReset={form.resetForm}
            />
          ) : (
            <>
              <StepProgress currentStep={form.step} onNavigate={form.goToStep} />

              <form onSubmit={form.submitForm} noValidate className="p-6 sm:p-8">
                {form.step === 1 && (
                  <StepPlanSchedule
                    formData={form.formData}
                    error={form.step1Error}
                    onSelectPlan={form.selectPlan}
                    onDateChange={form.updateDate}
                    onSelectCaloriePreset={form.selectCaloriePreset}
                    onCalorieNumberChange={form.updateCalorieNumber}
                    onNext={() => form.goToStep(2)}
                  />
                )}

                {form.step === 2 && (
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
                )}

                {form.step === 3 && (
                  <StepSubscriberForm
                    formData={form.formData}
                    allergyOptions={allergies.allergyOptions}
                    isSubmitting={form.isSubmitting}
                    submitError={form.submitError}
                    onInputChange={form.updateCustomerInput}
                    onEditPlan={() => form.goToStep(1)}
                    onBack={() => form.goToStep(2)}
                  />
                )}
              </form>
            </>
          )}
        </div>
      </main>

      <footer className="max-w-xl w-full mx-auto text-center mt-6 text-xs text-slate-400">
        BlendCraft • Personalized Weekly Smoothie Menus
      </footer>
    </div>
  );
}
