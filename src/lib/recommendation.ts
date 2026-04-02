import { OnboardingAnswers, Recommendation } from "./types";

const sampleCatalog: Recommendation[] = [
  { id: "car-1", model: "Sedan Supra", value: 28000 },
  { id: "car-2", model: "SUV Pro", value: 36000 },
  { id: "car-3", model: "Hatch Speed", value: 24000 },
  { id: "car-4", model: "Eletric X", value: 52000 },
  { id: "car-5", model: "Hibrid Plus", value: 42000 },
];

export function getRecommendations(
  answers: OnboardingAnswers,
  plan: "free" | "premium" = "free"
): { items: Recommendation[]; comparison?: Record<string, any> } {
  const filtered = sampleCatalog.filter((car) => {
    if (answers.fuelType === "eletrico") {
      return car.model.toLowerCase().includes("eletric") || car.model.toLowerCase().includes("hibrid");
    }
    if (answers.fuelType === "hibrido") {
      return car.model.toLowerCase().includes("hibrid") || car.model.toLowerCase().includes("electr");
    }
    return !car.model.toLowerCase().includes("eletric");
  });

  const cards = plan === "free" ? filtered.slice(0, 3) : filtered.slice(0, 5);

  return {
    items: cards,
    comparison: plan === "premium" ? { byPrice: true, byEfficiency: true } : undefined,
  };
}
