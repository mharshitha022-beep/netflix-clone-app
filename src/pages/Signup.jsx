import { useState } from 'react';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import { AuthLayout } from '../components/AuthLayout';
import { AuthInput } from '../components/AuthInput';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { validateAuthForm } from '../utils/validation';

export function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { signup, isAuthenticated } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const validation = validateAuthForm({ email, password }, true);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    if (!validation.isValid) {
      setErrors({
        email: validation.email,
        password: validation.password,
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const result = signup({ email: email.trim(), password });

      if (result.success) {
        addToast(result.message, 'success');
        navigate('/', { replace: true });
      } else {
        addToast(result.message, 'error');
      }
    } catch {
      addToast('Something went wrong. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout>
      <div className="bg-black/80 rounded-lg p-12 shadow-2xl">
        <h1 className="text-3xl font-bold mb-8">Sign Up</h1>

        <form onSubmit={handleSubmit} noValidate>
          <AuthInput
            type="email"
            name="email"
            label="Email address"
            value={email}
            onChange={setEmail}
            error={errors.email}
            required
            autoComplete="email"
          />
          <AuthInput
            type="password"
            name="password"
            label="Password (min 6 characters)"
            value={password}
            onChange={setPassword}
            error={errors.password}
            required
            autoComplete="new-password"
          />

          <button
            type="submit"
            disabled={!validation.isValid || isSubmitting}
            className="w-full mt-6 py-3 bg-red-600 hover:bg-red-700 disabled:bg-zinc-600 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 min-h-[48px]"
          >
            {isSubmitting ? (
              <LoadingSpinner size="sm" />
            ) : (
              'Sign Up'
            )}
          </button>
        </form>

        <p className="mt-6 text-zinc-500 text-center">
          Already have an account?{' '}
          <Link to="/login" className="text-white hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
