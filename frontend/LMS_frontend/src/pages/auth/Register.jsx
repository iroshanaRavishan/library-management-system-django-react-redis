import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import AuthLayout from '../../layouts/AuthLayout';

const Register = () => {
  const navigate = useNavigate();

  const { register } = useAuth();

  const [formData, setFormData] = useState({
    username: '',
    full_name: '',
    email: '',
    phone_number: '',
    password: '',
    confirm_password: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError('');

    if (
      formData.password !== formData.confirm_password
    ) {
      setError('Passwords do not match.');
      return;
    }

    const { confirm_password, ...registrationData } = formData;

    try {
      setLoading(true);

      await register(registrationData);

      navigate('/login', {
        replace: true,
        state: {
          message: 'Registration successful! Please sign in.',
        },
      });

    } catch (err) {
      const responseData = err.response?.data;

      let errorMessage = 'Registration failed. Please try again.';

      if (responseData) {
        const messages = Object.values(responseData).flat();
        errorMessage = messages.join(' ');
      }

      setError(errorMessage);

    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Register to become a member of our library."
    >
      {error && (
        <div className="auth-error">
          {error}
        </div>
      )}

      <form className="auth-form" onSubmit={handleSubmit}>

        <div className="mb-3">
          <label htmlFor="full_name" className="form-label">
            Full Name
          </label>

          <input
            type="text"
            id="full_name"
            name="full_name"
            className="form-control"
            placeholder="Enter your full name"
            value={formData.full_name}
            onChange={handleChange}
            autoComplete="name"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="username" className="form-label">
            Username
          </label>

          <input
            type="text"
            id="username"
            name="username"
            className="form-control"
            placeholder="Choose a username"
            value={formData.username}
            onChange={handleChange}
            autoComplete="username"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email Address
          </label>

          <input
            type="email"
            id="email"
            name="email"
            className="form-control"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="phone_number" className="form-label">
            Phone Number
          </label>

          <input
            type="tel"
            id="phone_number"
            name="phone_number"
            className="form-control"
            placeholder="Enter your phone number"
            value={formData.phone_number}
            onChange={handleChange}
            autoComplete="tel"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="password" className="form-label">
            Password
          </label>

          <input
            type="password"
            id="password"
            name="password"
            className="form-control"
            placeholder="Create a password"
            value={formData.password}
            onChange={handleChange}
            autoComplete="new-password"
            required
          />
        </div>

        <div className="mb-4">
          <label htmlFor="confirm_password" className="form-label">
            Confirm Password
          </label>

          <input
            type="password"
            id="confirm_password"
            name="confirm_password"
            className="form-control"
            placeholder="Confirm your password"
            value={formData.confirm_password}
            onChange={handleChange}
            autoComplete="new-password"
            required
          />
        </div>

        <button
          type="submit"
          className="auth-submit-button"
          disabled={loading}
        >
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>

      </form>

      <div className="auth-footer">
        Already have an account?{' '}
        <Link to="/login">
          Sign In
        </Link>
      </div>

    </AuthLayout>
  );
};

export default Register;
