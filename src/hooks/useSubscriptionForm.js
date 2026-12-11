/** Owns shared subscription form state and actions. */
import { useState } from 'react';
import { INITIAL_FORM_STATE } from '../config/subscription';
import { computeDietaryFlags, buildSubscriptionPayload } from '../utils/payloadHelpers';
import {
  getStep1ValidationError,
  getSubscriberValidationErrors,
} from '../utils/validationHelpers';
import { createSubscription } from '../services/subscriptionApi';

/** Owns shared wizard state and subscriber submission behavior. */
export function useSubscriptionForm() {
  const state = useSubscriptionFormState();
  const goToStep = createSubscriptionNavigation(state);
  const actions = createSubscriptionActions(state);
  const resetForm = createResetForm(state);
  return buildSubscriptionFormView(state, goToStep, actions, resetForm);
}

/** Creates the independent React state used by the subscription hook. */
function useSubscriptionFormState() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [step1Error, setStep1Error] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiResponse, setApiResponse] = useState(null);
  return {
    step, setStep, formData, setFormData, step1Error, setStep1Error,
    submitError, setSubmitError, fieldErrors, setFieldErrors,
    isSubmitting, setIsSubmitting, apiResponse, setApiResponse,
  };
}

/** Builds Step navigation from the shared form state. */
function createSubscriptionNavigation(state) {
  const validateStep1 = createStep1Validator(state.formData, state.setStep1Error);
  return createStepNavigator(state.setStep, validateStep1);
}

/** Groups plan, allergy, and subscriber actions. */
function createSubscriptionActions(state) {
  return {
    ...createStepOneActions(state.setFormData, state.setStep1Error),
    ...createAllergyActions(state.setFormData),
    ...createSubscriberActions(state),
  };
}

/** Builds the public form view without exposing setters. */
function buildSubscriptionFormView(state, goToStep, actions, resetForm) {
  return {
    step: state.step,
    formData: state.formData,
    step1Error: state.step1Error,
    submitError: state.submitError,
    fieldErrors: state.fieldErrors,
    isSubmitting: state.isSubmitting,
    apiResponse: state.apiResponse,
    submittedPayload: state.apiResponse
      ? buildSubscriptionPayload(state.formData) : null,
    goToStep,
    ...actions,
    resetForm,
  };
}

/** Creates the Step 1 validation and navigation helpers. */
function createStep1Validator(formData, setStep1Error) {
  return () => {
    const errorMessage = getStep1ValidationError(formData);
    setStep1Error(errorMessage);
    return !errorMessage;
  };
}

/** Creates navigation that respects Step 1 validation. */
function createStepNavigator(setStep, validateStep1) {
  return (targetStep) => {
    if (targetStep === 1 || validateStep1()) setStep(targetStep);
  };
}

/** Creates controlled plan, date, and calorie handlers. */
function createStepOneActions(setFormData, setStep1Error) {
  return {
    selectPlan: (plan) => setFormData((prev) => ({
      ...prev,
      plan_name: plan.name,
      preferences: { ...prev.preferences, days: plan.days },
    })),
    updateDate: (event) => {
      setStep1Error('');
      setFormData((prev) => ({ ...prev, [event.target.name]: event.target.value }));
    },
    selectCaloriePreset: (preset) => {
      setStep1Error('');
      setFormData((prev) => ({
        ...prev,
        preferences: {
          ...prev.preferences,
          calorie_target: { min: preset.min, max: preset.max },
        },
      }));
    },
    updateCalorieNumber: (bound, rawValue) => updateCalorieValue(
      setFormData,
      setStep1Error,
      bound,
      rawValue,
    ),
  };
}

/** Updates a calorie bound with a safe numeric value. */
function updateCalorieValue(setFormData, setStep1Error, bound, rawValue) {
  setStep1Error('');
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
}

/** Creates allergy selection and reset handlers. */
function createAllergyActions(setFormData) {
  return {
    toggleAllergy: (allergyId) => setFormData((prev) =>
      toggleAllergyInState(prev, allergyId)),
    clearAllergies: () => setFormData((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        allergies: [],
        ...computeDietaryFlags([]),
      },
    })),
  };
}

/** Applies one allergy toggle to immutable form state. */
function toggleAllergyInState(prev, allergyId) {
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
}

/** Creates field clearing and API submission handlers. */
function createSubscriberActions(state) {
  return {
    updateCustomerInput: (event) => {
      const { name, value } = event.target;
      state.setFieldErrors((previous) => clearFieldError(previous, name));
      state.setSubmitError('');
      state.setFormData((previous) => ({ ...previous, [name]: value }));
    },
    submitForm: (event) => submitSubscriberForm(event, state),
  };
}

/** Removes one field error after the corresponding input changes. */
function clearFieldError(previous, fieldName) {
  if (!previous[fieldName]) return previous;
  const next = { ...previous };
  delete next[fieldName];
  return next;
}

/** Validates and submits the subscriber form. */
async function submitSubscriberForm(event, state) {
  event.preventDefault();
  const payload = buildSubscriptionPayload(state.formData);
  const fieldErrors = getSubscriberValidationErrors(payload);
  if (Object.keys(fieldErrors).length > 0) {
    state.setFieldErrors(fieldErrors);
    state.setSubmitError('');
    return;
  }
  await submitSubscription(payload, state);
}

/** Calls the API and stores field or general errors safely. */
async function submitSubscription(payload, state) {
  state.setFieldErrors({});
  state.setSubmitError('');
  state.setIsSubmitting(true);
  try {
    const result = await createSubscription(payload);
    state.setApiResponse(result);
  } catch (error) {
    state.setFieldErrors(error.fieldErrors || {});
    state.setSubmitError(Object.keys(error.fieldErrors || {}).length
      ? '' : error.message || 'Unable to register subscription.');
  } finally {
    state.setIsSubmitting(false);
  }
}

/** Creates reset behavior for all form and error state. */
function createResetForm(state) {
  return () => {
    state.setFormData(INITIAL_FORM_STATE);
    state.setStep1Error('');
    state.setSubmitError('');
    state.setFieldErrors({});
    state.setApiResponse(null);
    state.setStep(1);
  };
}
