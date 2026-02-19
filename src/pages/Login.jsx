import { useState } from 'react';
import { Link, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { AuthLayout } from '../components/AuthLayout';
import { AuthInput } from '../components/AuthInput';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { validateAuthForm } from '../utils/validation';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login, isAuthenticated } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';
  const validation = validateAuthForm({ email, password }, false);

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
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
      const result = login({ email: email.trim(), password });

      if (result.success) {
        addToast(result.message, 'success');
        navigate(from, { replace: true });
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
        <h1 className="text-3xl font-bold mb-8">Sign In</h1>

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
            label="Password"
            value={password}
            onChange={setPassword}
            error={errors.password}
            required
            autoComplete="current-password"
          />

          <button
            type="submit"
            disabled={!validation.isValid || isSubmitting}
            className="w-full mt-6 py-3 bg-red-600 hover:bg-red-700 disabled:bg-zinc-600 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 min-h-[48px]"
          >
            {isSubmitting ? (
              <LoadingSpinner size="sm" />
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        <p className="mt-6 text-zinc-500 text-center">
          New to Netflix?{' '}
          <Link to="/signup" className="text-white hover:underline">
            Sign up now
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
