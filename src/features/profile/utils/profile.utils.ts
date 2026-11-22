import type { ChildGender, FeedingType } from "@/features/profile/types/type";

export const genderLabels: Record<ChildGender, string> = {
  male: "Laki-laki",
  female: "Perempuan",
};

export const feedingLabels: Record<FeedingType, string> = {
  breastmilk: "ASI",
  formula: "Susu Formula",
  mixed: "ASI dan Susu Formula",
  other: "Lainnya / Belum ditentukan",
};

export const getLocalDateString = () => {
  const date = new Date();

  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
};

export const getAgeMonths = (
  birthDate: string,
  today = getLocalDateString(),
) => {
  const [birthYear, birthMonth, birthDay] = birthDate.split("-").map(Number);

  const [year, month, day] = today.split("-").map(Number);

  if (!birthYear || !birthMonth || !birthDay || !year || !month || !day) {
    return 0;
  }

  const months =
    (year - birthYear) * 12 + (month - birthMonth) - (day < birthDay ? 1 : 0);

  return Math.max(0, months);
};

export const getAgeLabel = (birthDate: string) => {
  return `${getAgeMonths(birthDate)} bulan`;
};

export const formatProfileDate = (date: string) => {
  if (!date) return "Belum dilengkapi";

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
};

export const parseAllergies = (value: string) => {
  return [
    ...new Set(
      value
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
    ),
  ];
};
