export const SMOOTHIE_PLANS = [
    {
        id: 'standard',
        name: 'Seven Day Smoothie Plan',
        days: 7,
        tag: '7 days / week',
        description: 'Daily fruit, leafy green & superfood blends'
    },
    {
        id: 'weekday',
        name: 'Weekday Kickstart Plan',
        days: 5,
        tag: '5 days / week',
        description: 'Monday-Friday morning engergy blends'
    },
    {
        id: 'protien',
        name: 'Seven Day High-Protien Plan',
        days: 7,
        tag: '7 days / week',
        description: 'Daily plant based protien & post-workout blends'
    },
];

export const CALORIE_PRESETS = [
    {
        id: 'light',
        label: 'Light',
        rangeText: '100-300 kcal',
        min: 100,
        max: 300
    },

    {
        id: 'balanced',
        label: 'Balanced',
        rangeText: '100-500 kcal',
        min: 100,
        max: 500
    },

    {
        id: 'high_energy',
        label: 'High Energy',
        rangeText: '500-1000 kcal',
        min: 500,
        max: 1000
    }
];

//fallback if the allergies endpoint fails
export const FALLBACK_ALLERGY_OPTIONS = [
    { id: 'peanut', label: 'Peanut' },
    { id: 'tree_nuts', label: 'Tree Nuts' },
    { id: 'dairy', label: 'Dairy' },
    { id: 'soy', label: 'Soy' },
    { id: 'gluteen', label: 'Glueteen' },
    { id: 'sesame', label: 'Sesame' },
];

export const INITIAL_FORM_STATE = {
  first_name: '',
  last_name: '',
  middle_name: '',
  preferred_name: '',
  email: '',
  plan_name: 'Standard Smoothie Plan',
  start_date: new Date().toISOString().split('T')[0],
  end_date: new Date().toISOString().split('T')[0],
  preferences: {
    profile_name: 'Default Profile',
    days: 7,
    calorie_target: {
      min: 100,
      max: 500,
    },
    allergies: [],
    nut_free: false,
    gluten_free: false,
    dairy_free: false,
    soy_free: false,
  },
};