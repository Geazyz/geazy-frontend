export type ChildGender = "male" | "female";

export type FeedingType = "breastmilk" | "formula" | "mixed" | "other";

export interface ChildProfileInput {
  name: string;
  birthDate: string;
  gender: ChildGender;
  feedingType: FeedingType;
  allergies: string[];
}
