/** Provides pure validation helpers for the subscription wizard. */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function getStep1ValidationError(formData) {
  if (!formData.start_date || !formData.end_date) {
    return 'Please choose both a start date and an end date.';
  }
  if (formData.end_date < formData.start_date) {
    return 'End date must be on or after your start date.';
  }
  const { min, max } = formData.preferences.calorie_target;
  if (max < min) {
    return 'Maximum calories must be greater than or equal to minimum calories.';
  }
  return '';
}

/** Returns the first subscriber validation message for legacy callers. */
export function getSubscriberValidationError(payload) {
  const errors = getSubscriberValidationErrors(payload);
  return Object.values(errors)[0] || '';
}

/** Validates subscriber fields independently for field-level form rendering. */
export function getSubscriberValidationErrors(payload) {
  const errors = {};
  const firstName = String(payload.first_name || '').trim();
  const lastName = String(payload.last_name || '').trim();
  const email = String(payload.email || '').trim();

  if (!firstName) {
    errors.first_name = 'Please enter your first name.';
  }
  if (!lastName) {
    errors.last_name = 'Please enter your last name.';
  }
  if (!email) {
    errors.email = 'Please enter your email address to register.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  return errors;
}
