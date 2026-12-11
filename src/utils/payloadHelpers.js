const NUT_ALLERGENS = ['peanut', 'walnut' , 'cashew', 'pecan', 'hazelnut', 'pistaschio'];

const DAIRY_ALLERGENS = ['milk']; 

const GLUTEN_ALLERGENS = ['wheat', 'barley'];

const SOY_ALLERGENS = ["soy"];

/**
 * Formats snake_case or lowercase IDs into Title Case labels (e.g., "tree_nuts" -> "Tree Nuts").
 */
function formatLabelFromId(id) {
  return id
    .split('_')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Derives boolean dietary flags from the selected allergies array
 * so the API request never has conflicting flags.
 */
export function computeDietaryFlags(allergiesList = []) {
  const normalized = allergiesList.map((item) => item.toLowerCase());

  return {
    nut_free: normalized.some((a) => NUT_ALLERGENS.includes(a)),
    gluten_free: normalized.some((a) => GLUTEN_ALLERGENS.includes(a)),
    dairy_free: normalized.some((a) => DAIRY_ALLERGENS.includes(a)),
    soy_free: normalized.some((a) => SOY_ALLERGENS.includes(a)),
  };
}

/**
 * Normalizes various FastAPI allergy response shapes into [{ id, label }]:
 * - ["peanut", "soy"] -> [{ id: "peanut", label: "Peanut" }, ...]
 * - [{ id: "peanut", name: "Peanut" }] -> [{ id: "peanut", label: "Peanut" }]
 * - { data: [...] } or { allergies: [...] } -> unwrapped automatically
 */
export function normalizeAllergyOptions(rawResponse) {
  const list = Array.isArray(rawResponse)
    ? rawResponse
    : rawResponse?.data || rawResponse?.allergies || [];

  return list.map((item) => {
    if (typeof item === 'string') {
      const id = item.trim().toLowerCase();
      return { id, label: formatLabelFromId(id) };
    }

    const id = String(item.id || item.code || item.name || '')
      .trim()
      .toLowerCase();
    const label = item.label || item.name || formatLabelFromId(id);

    return { id, label };
  });
}

/**
 * Sanitizes React form state into the exact JSON schema expected by FastAPI.
 */
export function buildSubscriptionPayload(formData) {
  const { preferences } = formData;

  return {
    first_name: formData.first_name?.trim() ?? '',
    last_name: formData.last_name?.trim() ?? '',
    middle_name: formData.middle_name?.trim() ?? '',
    preferred_name: formData.preferred_name?.trim() ?? '',
    email: formData.email?.trim() ?? '',
    plan_name: formData.plan_name,
    start_date: formData.start_date,
    end_date: formData.end_date,
    preferences: {
      profile_name: preferences.profile_name,
      days: Number(preferences.days),
      calorie_target: {
        min: Number(preferences.calorie_target.min),
        max: Number(preferences.calorie_target.max),
      },
      allergies: preferences.allergies,
      nut_free: Boolean(preferences.nut_free),
      gluten_free: Boolean(preferences.gluten_free),
      dairy_free: Boolean(preferences.dairy_free),
      soy_free: Boolean(preferences.soy_free),
    },
  };
}
