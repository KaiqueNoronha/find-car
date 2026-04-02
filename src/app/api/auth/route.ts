import { NextRequest, NextResponse } from "next/server";
import { registerUser } from "@/auth";

type AuthRequest = {
  email?: string;
  password?: string;
  name?: string;
  type?: "register";
};

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const { email, password, name, type = "register" } = body as AuthRequest;

  if (!email || !password) {
    return NextResponse.json({ error: "email and password are required" }, { status: 400 });
  }

  if (type !== "register") {
    return NextResponse.json({ error: "unsupported auth action" }, { status: 400 });
  }

  try {
    const user = await registerUser(email, password, name);
    return NextResponse.json({ message: "Usuário registrado", user }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "USER_ALREADY_EXISTS") {
      return NextResponse.json({ error: "user already exists" }, { status: 409 });
    }

    return NextResponse.json({ error: "failed to register user" }, { status: 500 });
  }
}
