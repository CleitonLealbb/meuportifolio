import { NextResponse } from "next/server";

import { prisma } from "@/src/lib/prisma";

export async function GET() {
  try {
    const products = await prisma.product.findMany();

    return NextResponse.json({
      success: true,
      message: "Banco conectado com sucesso!",
      products,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Erro ao conectar com o banco.",
      },
      {
        status: 500,
      },
    );
  }
}