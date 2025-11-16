import * as yup from 'yup';

/**
 * Sign Up form validation schema
 */
export const signUpSchema = yup.object().shape({
  email: yup
    .string()
    .required('Email is required')
    .email('Please enter a valid email address')
    .lowercase()
    .trim(),
  password: yup
    .string()
    .required('Password is required')
    .min(8, 'Password must be at least 8 characters')
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      'Password must contain at least one uppercase letter, one lowercase letter, and one number'
    ),
  confirmPassword: yup
    .string()
    .required('Please confirm your password')
    .oneOf([yup.ref('password')], 'Passwords must match'),
});

/**
 * Log In form validation schema
 */
export const logInSchema = yup.object().shape({
  email: yup
    .string()
    .required('Email is required')
    .email('Please enter a valid email address')
    .lowercase()
    .trim(),
  password: yup
    .string()
    .required('Password is required'),
});

/**
 * Type inference for Sign Up form
 */
export type SignUpFormData = yup.InferType<typeof signUpSchema>;

/**
 * Type inference for Log In form
 */
export type LogInFormData = yup.InferType<typeof logInSchema>;
