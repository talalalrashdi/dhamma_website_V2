import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import {
  getAdminCookieName,
  getAdminSessionConfig,
  validateAdminCredentials,
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const password = typeof body?.password === "string" ? body.password : "";
  const user = await validateAdminCredentials(email, password);

  if (!user) {
    return NextResponse.json(
      { message: "بيانات الدخول غير صحيحة." },
      { status: 401 },
    );
  }

  const cookieStore = await cookies();
  const session = getAdminSessionConfig(user);

  cookieStore.set(getAdminCookieName(), session.value, {
    httpOnly: session.httpOnly,
    maxAge: session.maxAge,
    path: session.path,
    sameSite: session.sameSite,
    secure: session.secure,
  });

  return NextResponse.json({ success: true });
}
