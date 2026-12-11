import { useState, useEffect, useCallback } from 'react';
import { FALLBACK_ALLERGY_OPTIONS } from '../config/subscription';
import { fetchAllergies } from '../services/subscriptionApi';

export function useAllergyOptions() {
  const [allergyOptions, setAllergyOptions] = useState([]);
  const [isLoadingAllergies, setIsLoadingAllergies] = useState(true);
  const [allergyLoadError, setAllergyLoadError] = useState('');

  const loadAllergies = useCallback(async (signal) => {
    setIsLoadingAllergies(true);
    setAllergyLoadError('');

    try {
      const options = await fetchAllergies(signal);
      setAllergyOptions(options.length > 0 ? options : FALLBACK_ALLERGY_OPTIONS);
    } catch (err) {
      if (err.name === 'AbortError') return;
      setAllergyLoadError(err.message || 'API unreachable');
      setAllergyOptions(FALLBACK_ALLERGY_OPTIONS);
    } finally {
      setIsLoadingAllergies(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadAllergies(controller.signal);
    return () => controller.abort();
  }, [loadAllergies]);

  return {
    allergyOptions,
    isLoadingAllergies,
    allergyLoadError,
    retryLoadAllergies: () => loadAllergies(),
  };
}
