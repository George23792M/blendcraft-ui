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

export function getSubscriberValidationError(payload) {
  if (!payload.email) {
    return 'Please enter your email address to register.';
  }
  if (!EMAIL_REGEX.test(payload.email)) {
    return 'Please enter a valid email address.';
  }
  return '';
}
