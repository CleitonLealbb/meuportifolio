import { NextRequest, NextResponse } from "next/server";
import { createAdminSession } from "@/src/lib/admin-auth";

export async function POST(request: NextRequest) {
  try {
    const { password } = await request.json();

    if (
      !process.env.ADMIN_PASSWORD ||
      password !== process.env.ADMIN_PASSWORD
    ) {
      return NextResponse.json(
        {
          message: "Senha inválida.",
        },
        {
          status: 401,
        }
      );
    }

    const token = await createAdminSession();

    const response = NextResponse.json({
      success: true,
    });

    response.cookies.set("admin_session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch {
    return NextResponse.json(
      {
        message: "Erro ao realizar login.",
      },
      {
        status: 500,
      }
    );
  }
}