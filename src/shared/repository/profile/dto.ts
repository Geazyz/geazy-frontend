export interface SaveChildProfileDTO {
  nickname: string;
  birth_date: string;
  gender: "male" | "female";
  is_breastfeeding: boolean;
}

export interface ChildProfileDTO extends SaveChildProfileDTO {
  id: string;
  age_months: number;
  mpasi_eligible: boolean;
}
