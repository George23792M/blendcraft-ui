import { useState } from 'react';
import { INITIAL_FORM_STATE } from '../config/subscription';
import { computeDietaryFlags, buildSubscriptionPayload } from '../utils/payloadHelpers';
import {
  getStep1ValidationError,
  getSubscriberValidationError,
} from '../utils/validationHelpers';
import { createSubscription } from '../services/subscriptionApi';

export function useSubscriptionForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [step1Error, setStep1Error] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiResponse, setApiResponse] = useState(null);

  const validateStep1 = () => {
    const errorMsg = getStep1ValidationError(formData);
    setStep1Error(errorMsg);
    return !errorMsg;
  };

  const goToStep = (targetStep) => {
    if (targetStep === 1 || validateStep1()) {
      setStep(targetStep);
    }
  };

  // Step 1 Handlers
  const selectPlan = (plan) => {
    setFormData((prev) => ({
      ...prev,
      plan_name: plan.name,
      preferences: { ...prev.preferences, days: plan.days },
    }));
  };

  const updateDate = (e) => {
    const { name, value } = e.target;
    if (step1Error) setStep1Error('');
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const selectCaloriePreset = (preset) => {
    if (step1Error) setStep1Error('');
    setFormData((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        calorie_target: { min: preset.min, max: preset.max },
      },
    }));
  };

  const updateCalorieNumber = (bound, rawValue) => {
    if (step1Error) setStep1Error('');
    const parsed = rawValue === '' ? 0 : Math.max(0, Number(rawValue));
    setFormData((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        calorie_target: {
          ...prev.preferences.calorie_target,
          [bound]: Number.isNaN(parsed) ? 0 : parsed,
        },
      },
    }));
  };

  // Step 2 Handlers
  const toggleAllergy = (allergyId) => {
    setFormData((prev) => {
      const current = prev.preferences.allergies;
      const updated = current.includes(allergyId)
        ? current.filter((item) => item !== allergyId)
        : [...current, allergyId];

      return {
        ...prev,
        preferences: {
          ...prev.preferences,
          allergies: updated,
          ...computeDietaryFlags(updated),
        },
      };
    });
  };

  const clearAllergies = () => {
    setFormData((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        allergies: [],
        ...computeDietaryFlags([]), // Reuses helper instead of hardcoding false flags
      },
    }));
  };

  // Step 3 Handlers
  const updateCustomerInput = (e) => {
    const { name, value } = e.target;
    if (submitError) setSubmitError('');
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const submitForm = async (e) => {
    e.preventDefault();
    const payload = buildSubscriptionPayload(formData);
    const validationError = getSubscriberValidationError(payload);

    if (validationError) {
      setSubmitError(validationError);
      return;
    }

    setSubmitError('');
    setIsSubmitting(true);

    try {
      const result = await createSubscription(payload);
      setApiResponse(result);
    } catch (err) {
      setSubmitError(err.message || 'Unable to register subscription.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData(INITIAL_FORM_STATE);
    setStep1Error('');
    setSubmitError('');
    setApiResponse(null);
    setStep(1);
  };

  return {
    step,
    formData,
    step1Error,
    submitError,
    isSubmitting,
    apiResponse,
    submittedPayload: apiResponse ? buildSubscriptionPayload(formData) : null,
    goToStep,
    selectPlan,
    updateDate,
    selectCaloriePreset,
    updateCalorieNumber,
    toggleAllergy,
    clearAllergies,
    updateCustomerInput,
    submitForm,
    resetForm,
  };
}
