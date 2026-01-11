import { useState } from "react"

/**
 * useForm - A reusable custom React hook for form handling
 * @param {Object} options
 * @param {Object} options.initialValues - initial form values
 * @param {Function} options.validate - validation function
 * @param {Function} options.onSubmit - submit callback
 */
export function useForm({ initialValues = {}, validate, onSubmit }) {
  // ========================
  // 1. Internal States
  // ========================
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ========================
  // 2. Handle Change
  // ========================
  function handleChange(event) {
    const { name, value } = event.target;

    if (!name) return;

    setValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));
  }

  // ========================
  // 3. Handle Blur
  // ========================
  function handleBlur(event) {
    const { name } = event.target;

    if (!name) return;

    setTouched((prevTouched) => ({
      ...prevTouched,
      [name]: true,
    }));
  }

  // ========================
  // 4. Run Validation
  // ========================
  function runValidation(currentValues) {
    if (typeof validate !== "function") {
      return {};
    }

    return validate(currentValues) || {};
  }

  // ========================
  // 5. Handle Submit
  // ========================
  function handleSubmit(event) {
    event.preventDefault();

    setIsSubmitting(true);

    const validationErrors = runValidation(values);
    setErrors(validationErrors);

    // Mark all fields as touched
    const allTouched = Object.keys(values).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    setTouched(allTouched);

    // If no errors, submit
    if (Object.keys(validationErrors).length === 0) {
      if (typeof onSubmit === "function") {
        onSubmit(values);
      }
    }

    setIsSubmitting(false);
  }

  // ========================
  // 6. Reset Form
  // ========================
  function resetForm() {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setIsSubmitting(false);
  }

  // ========================
  // 7. Public API
  // ========================
  return {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
  };
}
