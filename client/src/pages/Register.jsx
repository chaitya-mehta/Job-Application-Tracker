import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useFormik } from 'formik';
import * as FaIcons from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { STATIC_MESSAGES } from '../utils/constants';
import { registerSchema } from '../utils/validation';

const Register = () => {
  const { register, user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    if (user) {
      navigate('/', { replace: true });
    }
  }, [user, navigate]);

  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    validationSchema: registerSchema,
    onSubmit: async (values) => {
      setLoading(true);
      const result = await register(
        values.name,
        values.email,
        values.password
      );
      setLoading(false);

      if (result.success) {
        showToast(STATIC_MESSAGES.REGISTRATION_SUCCESS, 'success');
        navigate('/', { replace: true });
      } else {
        showToast(result.error, 'error');
      }
    },
  });

  return (
    <div className="auth-container">
      <div className="auth-card glass">
        <div className="auth-header">
          <div className="auth-logo">
            <FaIcons.FaBriefcase style={{ marginRight: '10px' }} />
            JobTracker
          </div>
          <h1 className="auth-title">Create Account</h1>
          <p className="auth-subtitle">Organize and accelerate your job search</p>
        </div>

        <form onSubmit={formik.handleSubmit}>
          <div className="floating-group">
            <input
              type="text"
              name="name"
              className={`floating-input ${formik.values.name ? 'has-value' : ''} ${formik.touched.name && formik.errors.name ? 'has-error' : ''}`}
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            <label className="floating-label">Full Name</label>
            {formik.touched.name && formik.errors.name && (
              <div className="form-error">{formik.errors.name}</div>
            )}
          </div>

          <div className="floating-group">
            <input
              type="email"
              name="email"
              className={`floating-input ${formik.values.email ? 'has-value' : ''} ${formik.touched.email && formik.errors.email ? 'has-error' : ''}`}
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            <label className="floating-label">Email Address</label>
            {formik.touched.email && formik.errors.email && (
              <div className="form-error">{formik.errors.email}</div>
            )}
          </div>

          <div className="floating-group">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              className={`floating-input ${formik.values.password ? 'has-value' : ''} ${formik.touched.password && formik.errors.password ? 'has-error' : ''}`}
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              style={{ paddingRight: '2.5rem' }}
            />
            <label className="floating-label">Password</label>
            <button
              type="button"
              className="password-toggle-btn"
              onClick={() => setShowPassword(!showPassword)}
              title={showPassword ? 'Hide Password' : 'Show Password'}
            >
              {showPassword ? <FaIcons.FaEyeSlash /> : <FaIcons.FaEye />}
            </button>
            {formik.touched.password && formik.errors.password && (
              <div className="form-error">{formik.errors.password}</div>
            )}
          </div>

          <div className="floating-group">
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              name="confirmPassword"
              className={`floating-input ${formik.values.confirmPassword ? 'has-value' : ''} ${formik.touched.confirmPassword && formik.errors.confirmPassword ? 'has-error' : ''}`}
              value={formik.values.confirmPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              style={{ paddingRight: '2.5rem' }}
            />
            <label className="floating-label">Confirm Password</label>
            <button
              type="button"
              className="password-toggle-btn"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              title={showConfirmPassword ? 'Hide Password' : 'Show Password'}
            >
              {showConfirmPassword ? <FaIcons.FaEyeSlash /> : <FaIcons.FaEye />}
            </button>
            {formik.touched.confirmPassword && formik.errors.confirmPassword && (
              <div className="form-error">{formik.errors.confirmPassword}</div>
            )}
          </div>

          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>

        <div className="auth-footer">
          Already have an account?{' '}
          <Link to="/login" className="auth-link">
            Log In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
