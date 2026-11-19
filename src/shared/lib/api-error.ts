import { isAxiosError } from "axios";

type AuthOperation = "login" | "register" | "logout";

export const getAuthErrorMessage = (
  error: unknown,
  operation: AuthOperation,
): string => {
  if (!isAxiosError(error)) {
    return "Terjadi kesalahan yang tidak terduga.";
  }

  if (!error.response) {
    return error.code === "ECONNABORTED"
      ? "Waktu koneksi habis. Silakan coba kembali."
      : "Tidak dapat terhubung dengan server.";
  }

  const status = error.response.status;

  switch (status) {
    case 400:
    case 422:
      return "Periksa kembali data yang kamu masukkan.";

    case 401:
      return operation === "login"
        ? "Email atau kata sandi tidak sesuai."
        : "Sesi tidak valid atau sudah berakhir.";

    case 403:
      return "Kamu tidak memiliki izin untuk melakukan tindakan ini.";

    case 409:
      return operation === "register"
        ? "Registrasi tidak dapat diproses dengan data tersebut."
        : "Terjadi konflik data.";

    case 429:
      return "Terlalu banyak percobaan. Silakan coba lagi nanti.";

    default:
      if (status >= 500) {
        return "Server sedang mengalami gangguan.";
      }

      return "Terjadi kesalahan. Silakan coba kembali.";
  }
};
