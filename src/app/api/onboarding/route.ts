import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/auth";
import { prisma } from "@/lib/prisma";

type OnboardingPayload = {
  usage?: string;
  budgetRange?: string;
  fuelType?: string;
};

export async function POST(req: NextRequest) {
  const sessionUser = await getCurrentUser();
  const payload = (await req.json().catch(() => ({}))) as OnboardingPayload;
  const { usage, budgetRange, fuelType } = payload;

  if (!sessionUser?.id) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  if (!usage || !budgetRange || !fuelType) {
    return NextResponse.json(
      { error: "usage, budgetRange and fuelType are required" },
      { status: 400 }
    );
  }

  const user = await prisma.user.findUnique({
    where: { id: sessionUser.id },
    select: { id: true },
  });

  if (!user) {
    return NextResponse.json({ error: "user not found" }, { status: 404 });
  }

  const onboarding = await prisma.onboardingProfile.upsert({
    where: { userId: sessionUser.id },
    update: {
      usage,
      budgetRange,
      fuelType,
    },
    create: {
      userId: sessionUser.id,
      usage,
      budgetRange,
      fuelType,
    },
  });

  return NextResponse.json({ message: "Onboarding salvo", data: onboarding });
}

export async function GET(req: NextRequest) {
  const sessionUser = await getCurrentUser();
  const userId = req.nextUrl.searchParams.get("userId") ?? sessionUser?.id ?? null;

  if (userId) {
    const onboarding = await prisma.onboardingProfile.findUnique({
      where: { userId },
    });

    return NextResponse.json({ data: onboarding });
  }

  return NextResponse.json({
    questions: [
      { id: 1, title: "Uso principal", options: ["Urbano", "Família", "Off-road"] },
      { id: 2, title: "Orçamento estimado", options: ["Até 30k", "30k-70k", "Acima de 70k"] },
      { id: 3, title: "Tipo de combustível", options: ["Gasolina", "Elétrico", "Híbrido"] },
    ],
  });
}
