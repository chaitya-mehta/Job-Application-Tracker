import * as Yup from 'yup';

export const loginSchema = Yup.object().shape({
  email: Yup.string()
    .email('Please enter a valid email address')
    .required('Email is required'),
  password: Yup.string().required('Password is required'),
});

export const registerSchema = Yup.object().shape({
  name: Yup.string().required('Full name is required'),
  email: Yup.string()
    .email('Please enter a valid email address')
    .required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password'), null], 'Passwords do not match')
    .required('Confirm password is required'),
});

export const applicationSchema = Yup.object().shape({
  company: Yup.string().trim().required('Company name is required'),
  role: Yup.string().trim().required('Role or position is required'),
  location: Yup.string().required('Location type is required'),
  status: Yup.string().required('Hiring status is required'),
  appliedDate: Yup.date()
    .required('Applied date is required')
    .max(new Date(Date.now() + 60000), 'Applied date cannot be in the future'),
  nextFollowUpDate: Yup.date().nullable(),
  salaryExpectation: Yup.number()
    .min(0, 'Salary expectation cannot be negative')
    .nullable(),
  notes: Yup.string().nullable(),
});
