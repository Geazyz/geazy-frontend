import { isAxiosError } from "axios";

type RecoveryOperation =
  "forgot-password" | "verify-otp" | "resend-otp" | "reset-password";

export const getRecoveryErrorMessage = (
  error: unknown,
  operation: RecoveryOperation,
): string => {
  if (!isAxiosError(error)) {
    return "Terjadi kesalahan yang tidak terduga.";
  }

  if (!error.response) {
    return "Tidak dapat terhubung dengan server.";
  }

  const status = error.response.status;

  if (status === 429) {
    return "Terlalu banyak percobaan. Silakan coba lagi nanti.";
  }

  if (status >= 500) {
    return "Server sedang mengalami gangguan.";
  }

  if (operation === "verify-otp") {
    if ([400, 422].includes(status)) {
      return "Kode OTP tidak valid atau sudah kedaluwarsa.";
    }
  }

  if ([401, 403, 410].includes(status)) {
    return "Sesi pemulihan tidak valid atau sudah berakhir. Silakan mulai kembali.";
  }

  if (operation === "reset-password") {
    if ([400, 422].includes(status)) {
      return "Kata sandi tidak dapat digunakan. Periksa kembali kata sandi kamu.";
    }
  }

  return "Permintaan gagal diproses. Silakan coba kembali.";
};
