export const loginPaths = {
  forgotPassword: "/login?step=forgot-password",
  verifyOtp: "/login?step=verify-otp",
  resetPassword: "/login?step=reset-password",
  verifyEmail: "/login?step=verify-email",
  verifyEmailOtp: "/login?step=verify-email-otp",
  google: "/login?step=google",
} as const;
