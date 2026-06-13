import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useFormik } from 'formik';
import * as FaIcons from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { STATIC_MESSAGES } from '../utils/constants';
import { loginSchema } from '../utils/validation';

const Login = () => {
  const { login, user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (user) {
      navigate('/', { replace: true });
    }
  }, [user, navigate]);

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: loginSchema,
    onSubmit: async (values) => {
      setLoading(true);
      const result = await login(values.email, values.password);
      setLoading(false);

      if (result.success) {
        showToast(STATIC_MESSAGES.LOGIN_SUCCESS, 'success');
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
          <h1 className="auth-title">Welcome Back</h1>
          <p className="auth-subtitle">Monitor and track your job search</p>
        </div>

        <form onSubmit={formik.handleSubmit}>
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

          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? 'Logging In...' : 'Log In'}
          </button>
        </form>

        <div className="auth-footer">
          Don't have an account?{' '}
          <Link to="/register" className="auth-link">
            Register Here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
