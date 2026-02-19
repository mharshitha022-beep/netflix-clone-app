/**
 * Form validation utilities
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 6;

/**
 * Validate email format
 */
export function validateEmail(email) {
  if (!email || !email.trim()) {
    return 'Email is required';
  }
  if (!EMAIL_REGEX.test(email.trim())) {
    return 'Please enter a valid email address';
  }
  return null;
}

/**
 * Validate password
 */
export function validatePassword(password, isSignup = false) {
  if (!password) {
    return 'Password is required';
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    return `Password must be at least ${MIN_PASSWORD_LENGTH} characters`;
  }
  return null;
}

/**
 * Validate auth form (email + password)
 */
export function validateAuthForm({ email, password }, isSignup = false) {
  const emailError = validateEmail(email);
  const passwordError = validatePassword(password, isSignup);

  return {
    email: emailError,
    password: passwordError,
    isValid: !emailError && !passwordError,
  };
}
