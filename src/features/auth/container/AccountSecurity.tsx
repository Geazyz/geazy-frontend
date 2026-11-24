"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/shared/components/ui/button";
import { useLogoutMutation, useMeQuery } from "@/shared/repository/auth/query";
import { changePasswordAction } from "@/shared/repository/auth/action";
import { getRecoveryErrorMessage } from "@/features/auth/utils/recovery-error";

export default function AccountSecurity() {
  const router = useRouter();
  const me = useMeQuery();
  const logout = useLogoutMutation();
  const changePassword = useMutation({ mutationFn: changePasswordAction });

  if (me.isPending) return <p role="status">Memeriksa sesi…</p>;

  if (me.isError) {
    return (
      <div className="space-y-4">
        <p role="alert">Sesi tidak dapat diperiksa.</p>
        <Button type="button" onClick={() => void me.refetch()}>
          Coba lagi
        </Button>
      </div>
    );
  }

  if (!me.data)
    return (
      <Link href="/login" className="underline">
        Masuk untuk mengelola akun
      </Link>
    );

  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-xl font-bold">Keamanan akun</h1>
        <p className="text-sm break-all">{me.data.user.email}</p>
      </div>
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          const form = event.currentTarget;
          const fields = new FormData(form);
          changePassword.mutate(
            {
              old_password: String(fields.get("old_password")),
              new_password: String(fields.get("new_password")),
            },
            { onSuccess: () => form.reset() },
          );
        }}
      >
        <label className="block text-sm font-semibold">
          Kata sandi saat ini
          <input
            name="old_password"
            type="password"
            autoComplete="current-password"
            required
            maxLength={128}
            className="mt-1 block w-full rounded-lg border p-2"
          />
        </label>
        <label className="block text-sm font-semibold">
          Kata sandi baru
          <input
            name="new_password"
            type="password"
            autoComplete="new-password"
            required
            minLength={10}
            maxLength={128}
            className="mt-1 block w-full rounded-lg border p-2"
          />
        </label>
        <Button
          type="submit"
          disabled={changePassword.isPending || logout.isPending}
        >
          Ubah kata sandi
        </Button>
        {changePassword.isSuccess && (
          <p role="status">Kata sandi diperbarui.</p>
        )}
        {changePassword.isError && (
          <p role="alert">
            {getRecoveryErrorMessage(changePassword.error, "change-password")}
          </p>
        )}
      </form>
      <div className="flex items-center gap-4">
        <Button
          type="button"
          variant="outline"
          disabled={logout.isPending || changePassword.isPending}
          onClick={() =>
            logout.mutate(undefined, {
              onSuccess: () => router.replace("/login"),
            })
          }
        >
          Keluar
        </Button>
        <Link href="/dashboard" className="text-sm underline">
          Kembali ke dashboard
        </Link>
      </div>
      {logout.isError && <p role="alert">Gagal keluar. Silakan coba lagi.</p>}
    </section>
  );
}
