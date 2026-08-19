import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import { prisma } from "@/src/lib/prisma";
import { verifyAdminSession } from "@/src/lib/admin-auth";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("admin_session")?.value;

    const authenticated = await verifyAdminSession(token);

    if (!authenticated) {
      return NextResponse.json(
        {
          message: "Não autorizado.",
        },
        {
          status: 401,
        },
      );
    }

    const products = await prisma.product.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(products);
  } catch (error) {
    console.error("Erro ao buscar produtos do admin:", error);

    return NextResponse.json(
      {
        message: "Erro ao buscar produtos.",
      },
      {
        status: 500,
      },
    );
  }
}