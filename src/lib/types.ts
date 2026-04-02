export type UserPlan = "free" | "premium";

export interface User {
  id: string;
  email: string;
  name?: string;
  plan: UserPlan;
}

export interface OnboardingAnswers {
  userId: string;
  usage: "urbano" | "familia" | "offroad";
  budgetRange: "30k" | "70k" | "acima";
  fuelType: "gasolina" | "eletrico" | "hibrido";
}

export interface Recommendation {
  id: string;
  model: string;
  value: number;
  score?: number;
}
