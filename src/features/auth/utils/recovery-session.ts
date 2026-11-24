export const recoveryEmailKey = "geazy_recovery_email";

let resetToken: string | undefined;

export function setRecoveryToken(token?: string) {
  resetToken = token;
}

export function getRecoveryToken() {
  return resetToken;
}
