import { useCallback, useState } from 'react';
import { submitContactBrief } from '../services/api';

export const PROJECT_TYPES = [
  'Interactive Flagship',
  'Design System + Motion',
  'WebGL / Product Launch',
  'Creative Frontend Audit',
];

export const BUDGET_TIERS = [
  '$10k – $15k',
  '$15k – $30k',
  '$30k – $60k',
  '$60k+',
];

const INITIAL_FORM = {
  name: '',
  email: '',
  projectType: PROJECT_TYPES[0],
  budget: BUDGET_TIERS[1],
  message: '',
};

/**
 * Custom hook encapsulating contact form state, API submission, and toast notifications.
 */
export function useContactForm({ onNotify } = {}) {
  const [formState, setFormState] = useState(INITIAL_FORM);
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [feedback, setFeedback] = useState('');

  const updateField = useCallback((field, value) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      setStatus('submitting');
      setFeedback('');

      try {
        const data = await submitContactBrief(formState);
        const successMsg =
          data.message ||
          `Brief received (${data.id || 'confirmed'}). Our team will reply within 24 hours.`;

        setStatus('success');
        setFeedback(successMsg);
        setFormState((prev) => ({
          ...prev,
          name: '',
          email: '',
          message: '',
        }));

        onNotify?.({
          type: 'success',
          title: 'Brief Transmitted',
          description: data.emailDispatched
            ? 'Saved to database & email notification dispatched.'
            : successMsg,
        });
      } catch (err) {
        const errorMsg = err.message || 'Network error while sending inquiry.';
        setStatus('error');
        setFeedback(errorMsg);

        onNotify?.({
          type: 'error',
          title: 'Transmission Failed',
          description: errorMsg,
        });
      }
    },
    [formState, onNotify]
  );

  return {
    formState,
    updateField,
    status,
    feedback,
    handleSubmit,
  };
}
