"use client";

import { useState } from "react";
import { Baby, HeartHandshake, Plus, UsersRound } from "lucide-react";
import ChildProfileCard from "@/features/profile/components/ChildProfileCard";
import ChildProfileForm from "@/features/profile/components/ChildProfileForm";
import ProfileAccountCard from "@/features/profile/components/ProfileAccountCard";
import { useDashboardChild } from "@/features/dashboard/container/DashboardChildProvider";
import { useMeQuery } from "@/shared/repository/auth/query";
import type { SaveChildProfileDTO } from "@/shared/repository/profile/dto";
import {
  useSaveChildProfileMutation,
  useDeleteChildProfileMutation,
} from "@/shared/repository/profile/query";

const Profile = () => {
  const [formMode, setFormMode] = useState<string | null>(null);
  const selection = useDashboardChild();
  const user = useMeQuery().data?.user;
  const save = useSaveChildProfileMutation();
  const remove = useDeleteChildProfileMutation();
  const profiles = selection?.children;
  const childrenList = profiles?.data ?? [];
  const selectedChildId = selection?.selectedChild?.id;
  const busy = save.isPending || remove.isPending;

  const openForm = (mode: string | null) => {
    save.reset();
    setFormMode(mode);
  };

  const editingChild =
    formMode && formMode !== "new"
      ? (childrenList.find((child) => child.id === formMode) ?? null)
      : null;

  const handleSave = (data: SaveChildProfileDTO) => {
    if (!formMode || busy) return;
    save.mutate(
      { id: formMode === "new" ? undefined : formMode, data },
      {
        onSuccess: (child) => {
          if (formMode === "new" && child) selection?.selectChild(child.id);
          setFormMode(null);
        },
      },
    );
  };

  const handleDelete = (id: string, name: string) => {
    if (busy) return;
    const confirmed = window.confirm(
      `Hapus profil ${name}? Tindakan ini tidak bisa dibatalkan.`,
    );

    if (!confirmed) return;

    remove.mutate(id, {
      onSuccess: () => {
        if (formMode === id) setFormMode(null);
      },
    });
  };

  return (
    <div className="space-y-6 pb-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#E0ECD6] px-3 py-1.5 text-xs font-semibold text-[#4E7954]">
            <HeartHandshake className="size-3.5" />
            Family Profile
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-[#285C46] sm:text-3xl">
            Profil Keluarga
          </h1>

          <p className="mt-2 text-sm leading-6 text-[#789174]">
            Kelola informasi akun dan profil si kecil dalam satu tempat.
          </p>
        </div>
      </div>

      <section className="relative overflow-hidden rounded-[28px] bg-[#E0ECD6] p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-14 size-64 rounded-full border-35 border-white/20"
        />

        <div className="relative flex items-center justify-between gap-6">
          <div className="max-w-xl">
            <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-white/70 px-3 py-1.5 text-xs font-semibold text-[#4F7958]">
              <UsersRound className="size-4" />
              Keluarga Geazy
            </div>

            <h2 className="text-2xl font-extrabold tracking-tight text-[#285C46] sm:text-3xl">
              Tumbuh Bersama Keluarga
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#5B7B59]">
              Setiap anak punya perjalanan tumbuh yang berbeda. Simpan informasi
              masing-masing anak agar pemantauan dan pencatatan tidak tercampur.
            </p>

            <span className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white/70 px-4 py-2.5 text-xs font-semibold text-[#416C4C]">
              <Baby className="size-4" />
              {profiles?.data
                ? `${childrenList.length} profil anak`
                : "Profil anak"}
            </span>
          </div>

          <div className="hidden size-36 shrink-0 items-center justify-center rounded-full bg-white/35 lg:flex">
            <UsersRound className="size-18 text-[#5D8153]" strokeWidth={1.25} />
          </div>
        </div>
      </section>

      {user && <ProfileAccountCard user={user} />}

      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Baby className="size-5 text-[#5D8153]" />

              <h2 className="text-lg font-bold text-[#285C46]">Profil Anak</h2>
            </div>

            <p className="mt-1 text-xs text-[#829580]">
              Pilih profil aktif untuk ditampilkan di dashboard.
            </p>
          </div>

          <button
            type="button"
            disabled={busy}
            onClick={() => openForm(formMode === "new" ? null : "new")}
            className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#285C46] bg-[#F5D8A6] px-4 text-sm font-semibold text-[#285C46] transition-colors hover:bg-[#EDCC94]"
          >
            <Plus className="size-4" />
            Tambah Anak
          </button>
        </div>

        {(formMode === "new" || editingChild) && (
          <ChildProfileForm
            key={formMode}
            initialChild={editingChild}
            onSave={handleSave}
            onCancel={() => openForm(null)}
            busy={busy}
            error={
              save.isError
                ? "Gagal menyimpan profil. Silakan coba lagi."
                : undefined
            }
          />
        )}

        {remove.isError && (
          <p role="alert">Gagal menghapus profil. Silakan coba lagi.</p>
        )}
        {profiles?.isError && (
          <div>
            <p role="alert">Gagal memuat profil anak.</p>
            <button
              type="button"
              className="text-primary underline"
              onClick={() => void profiles.refetch()}
            >
              Coba lagi
            </button>
          </div>
        )}
        {profiles?.isPending && <p role="status">Memuat profil anak…</p>}
        {profiles?.data &&
          (childrenList.length === 0 ? (
            <div className="flex min-h-72 flex-col items-center justify-center rounded-[24px] border border-[#E6ECE2] bg-white p-8 text-center">
              <div className="mb-5 flex size-18 items-center justify-center rounded-2xl bg-[#E0ECD6]">
                <Baby className="size-9 text-[#285C46]" />
              </div>

              <h3 className="text-lg font-bold text-[#285C46]">
                Belum Ada Profil Anak
              </h3>

              <p className="mt-2 max-w-sm text-sm leading-7 text-[#789174]">
                Tambahkan profil anak pertama untuk melihat ringkasannya di
                dashboard.
              </p>

              <button
                type="button"
                disabled={busy}
                onClick={() => openForm("new")}
                className="mt-6 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-[#285C46] bg-[#F5D8A6] px-5 text-sm font-semibold text-[#285C46]"
              >
                <Plus className="size-4" />
                Tambah Profil Anak
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              {childrenList.map((child) => (
                <ChildProfileCard
                  key={child.id}
                  child={child}
                  isActive={child.id === selectedChildId}
                  busy={busy}
                  onSelect={() => selection?.selectChild(child.id)}
                  onEdit={() => openForm(child.id)}
                  onDelete={() => handleDelete(child.id, child.nickname)}
                />
              ))}
            </div>
          ))}
      </section>
    </div>
  );
};

export default Profile;
