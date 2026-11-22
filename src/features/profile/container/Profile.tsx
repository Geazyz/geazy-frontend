"use client";

import { useState } from "react";
import { Baby, HeartHandshake, Plus, UsersRound } from "lucide-react";
import ChildProfileCard from "@/features/profile/components/ChildProfileCard";
import ChildProfileForm from "@/features/profile/components/ChildProfileForm";
import ProfileAccountCard from "@/features/profile/components/ProfileAccountCard";
import {
  useDashboardData,
  useDashboardStore,
} from "@/shared/store/dashboard.store";
import { useGrowthStore } from "@/features/growth/store/growth.store";
import { useNutrilogStore } from "@/features/nutrilog/store/nutrilog.store";
import { useMenuStore } from "@/features/menu/store/menu.store";
import type { ChildProfileInput } from "@/features/profile/types/type";

const omitChildData = (record: Record<string, string[]>, childId: string) => {
  return Object.fromEntries(
    Object.entries(record).filter(([id]) => id !== childId),
  );
};

const Profile = () => {
  const [formMode, setFormMode] = useState<"new" | string | null>(null);

  const { childrenList, selectedChildId, setSelectedChildId } =
    useDashboardData();

  const addChild = useDashboardStore((state) => state.addChild);

  const updateChild = useDashboardStore((state) => state.updateChild);

  const removeChild = useDashboardStore((state) => state.removeChild);

  const editingChild =
    formMode && formMode !== "new"
      ? (childrenList.find((child) => child.id === formMode) ?? null)
      : null;

  const handleSave = (data: ChildProfileInput) => {
    if (formMode === "new") {
      addChild(data);
    } else if (formMode) {
      updateChild(formMode, data);
    }

    setFormMode(null);
  };

  const handleDelete = (id: string, name: string) => {
    const confirmed = window.confirm(
      `Hapus profil ${name} beserta seluruh data pengukuran dan pencatatan makanannya? Tindakan ini tidak bisa dibatalkan.`,
    );

    if (!confirmed) return;

    useGrowthStore.setState((state) => ({
      measurements: state.measurements.filter(
        (measurement) => measurement.childId !== id,
      ),
    }));

    useNutrilogStore.setState((state) => ({
      entries: state.entries.filter((entry) => entry.childId !== id),
    }));

    useMenuStore.setState((state) => ({
      pantryByChild: omitChildData(state.pantryByChild, id),
      excludedByChild: omitChildData(state.excludedByChild, id),
      favoritesByChild: omitChildData(state.favoritesByChild, id),
    }));

    removeChild(id);

    if (formMode === id) {
      setFormMode(null);
    }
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
              {childrenList.length} profil anak
            </span>
          </div>

          <div className="hidden size-36 shrink-0 items-center justify-center rounded-full bg-white/35 lg:flex">
            <UsersRound className="size-18 text-[#5D8153]" strokeWidth={1.25} />
          </div>
        </div>
      </section>

      <ProfileAccountCard />

      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Baby className="size-5 text-[#5D8153]" />

              <h2 className="text-lg font-bold text-[#285C46]">Profil Anak</h2>
            </div>

            <p className="mt-1 text-xs text-[#829580]">
              Pilih profil aktif untuk digunakan di seluruh fitur Geazy.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setFormMode(formMode === "new" ? null : "new")}
            className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#285C46] bg-[#F5D8A6] px-4 text-sm font-semibold text-[#285C46] transition-colors hover:bg-[#EDCC94]"
          >
            <Plus className="size-4" />
            Tambah Anak
          </button>
        </div>

        {formMode && (
          <ChildProfileForm
            key={formMode}
            initialChild={editingChild}
            onSave={handleSave}
            onCancel={() => setFormMode(null)}
          />
        )}

        {childrenList.length === 0 ? (
          <div className="flex min-h-72 flex-col items-center justify-center rounded-[24px] border border-[#E6ECE2] bg-white p-8 text-center">
            <div className="mb-5 flex size-18 items-center justify-center rounded-2xl bg-[#E0ECD6]">
              <Baby className="size-9 text-[#285C46]" />
            </div>

            <h3 className="text-lg font-bold text-[#285C46]">
              Belum Ada Profil Anak
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-7 text-[#789174]">
              Tambahkan profil anak pertama agar kamu dapat menggunakan
              G-Growth, G-NutriLog, dan G-Menu.
            </p>

            <button
              type="button"
              onClick={() => setFormMode("new")}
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
                onSelect={() => setSelectedChildId(child.id)}
                onEdit={() => setFormMode(child.id)}
                onDelete={() => handleDelete(child.id, child.name)}
              />
            ))}
          </div>
        )}
      </section>

      <div className="rounded-[20px] border border-[#E3EAD9] bg-[#F0F5EB] p-4 text-xs leading-6 text-[#6E866A] sm:p-5">
        Data pada halaman ini masih tersimpan dalam memori Zustand. Perubahan
        belum disimpan ke backend dan akan kembali ke data contoh setelah
        refresh. Informasi profil anak nantinya akan digunakan oleh fitur
        pertumbuhan, nutrisi, serta rekomendasi menu.
      </div>
    </div>
  );
};

export default Profile;
