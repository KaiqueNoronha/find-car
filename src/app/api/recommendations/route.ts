import { Plan } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/auth";
import { prisma } from "@/lib/prisma";

interface RecommendationOptions {
  plan?: "free" | "premium";
}

function mapPlan(plan: "free" | "premium") {
  return plan === "premium" ? Plan.PREMIUM : Plan.FREE;
}

export async function POST(req: NextRequest) {
  const sessionUser = await getCurrentUser();
  const { plan = "free" } = (await req.json().catch(() => ({}))) as RecommendationOptions;

  if (!sessionUser?.id) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const user = await prisma.user.findUnique({
    where: { id: sessionUser.id },
    include: {
      onboarding: true,
    },
  });

  if (!user) {
    return NextResponse.json({ error: "user not found" }, { status: 404 });
  }

  const limit = plan === "premium" ? 20 : 3;
  const cars = await prisma.car.findMany({
    take: limit,
    orderBy: [{ priceMin: "asc" }, { name: "asc" }],
    include: {
      pros: true,
      cons: true,
      ipvAs: {
        orderBy: { year: "desc" },
        take: 1,
      },
    },
  });

  await prisma.user.update({
    where: { id: sessionUser.id },
    data: {
      plan: mapPlan(plan),
    },
  });

  if (cars.length > 0) {
    await prisma.userRecommendation.createMany({
      data: cars.map((car, index) => ({
        userId: sessionUser.id,
        carId: car.id,
        plan: mapPlan(plan),
        score: Number((100 - index * 5).toFixed(2)),
      })),
      skipDuplicates: true,
    });
  }

  const items = cars.map((car, index) => ({
    id: car.id,
    model: car.version ? `${car.name} ${car.version}` : car.name,
    category: car.category,
    yearStart: car.yearStart,
    yearEnd: car.yearEnd,
    value: car.priceMin ?? car.priceMax ?? null,
    pros: car.pros.map((item) => item.text),
    cons: car.cons.map((item) => item.text),
    latestIpva: car.ipvAs[0]?.value ?? null,
    score: Number((100 - index * 5).toFixed(2)),
  }));

  return NextResponse.json({
    plan,
    onboardingComplete: Boolean(user.onboarding),
    itemCount: items.length,
    items,
    comparison:
      plan === "premium"
        ? { byCost: true, byConsumption: true, byIpva: true }
        : undefined,
  });
}
