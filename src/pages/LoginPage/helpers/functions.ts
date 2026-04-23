export type LoginFormErrors = {
  email?: string;
  password?: string;
  credentials?: string;
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateLoginForm = (values: {
  email: string;
  password: string;
}): LoginFormErrors => {
  const errors: LoginFormErrors = {};

  const email = values.email.trim();
  const password = values.password.trim();

  if (!email) {
    errors.email = "Email is required.";
  } else if (!emailRegex.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!password) {
    errors.password = "Password is required.";
  }

  return errors;
};
