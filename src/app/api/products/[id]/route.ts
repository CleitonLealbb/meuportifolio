import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

import { prisma } from "@/src/lib/prisma";
import { verifyAdminSession } from "@/src/lib/admin-auth";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_session")?.value;

  return verifyAdminSession(token);
}

function parsePrice(value: unknown) {
  if (
    value === null ||
    value === undefined ||
    (typeof value === "string" && value.trim() === "")
  ) {
    return null;
  }

  const parsedValue = Number(value);

  return Number.isFinite(parsedValue) && parsedValue >= 0
    ? parsedValue
    : undefined;
}

export async function PUT(
  request: NextRequest,
  context: RouteContext,
) {
  try {
    const authenticated = await isAdminAuthenticated();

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

    const { id } = await context.params;
    const body = await request.json();

    const {
      name,
      description,
      image,
      price,
      oldPrice,
      store,
      category,
      productUrl,
      affiliateUrl,
      featured,
      active,
    } = body;

    if (
      !name ||
      !image ||
      !store ||
      !category ||
      !productUrl ||
      !affiliateUrl
    ) {
      return NextResponse.json(
        {
          message: "Preencha todos os campos obrigatórios.",
        },
        {
          status: 400,
        },
      );
    }

    const parsedPrice = parsePrice(price);
    const parsedOldPrice = parsePrice(oldPrice);

    if (
      parsedPrice === undefined ||
      parsedOldPrice === undefined
    ) {
      return NextResponse.json(
        {
          message: "Preço inválido.",
        },
        {
          status: 400,
        },
      );
    }

    const existingProduct = await prisma.product.findUnique({
      where: {
        id,
      },
      select: {
        id: true,
        active: true,
      },
    });

    if (!existingProduct) {
      return NextResponse.json(
        {
          message: "Produto não encontrado.",
        },
        {
          status: 404,
        },
      );
    }

    const product = await prisma.product.update({
      where: {
        id,
      },
      data: {
        name,
        description: description || null,
        image,
        price: parsedPrice,
        oldPrice: parsedOldPrice,
        store,
        category,
        productUrl,
        affiliateUrl,
        featured: Boolean(featured),
        active:
          typeof active === "boolean"
            ? active
            : existingProduct.active,
      },
    });

    return NextResponse.json(product);
  } catch (error) {
    console.error("Erro ao editar produto:", error);

    return NextResponse.json(
      {
        message: "Erro ao editar produto.",
      },
      {
        status: 500,
      },
    );
  }
}

export async function DELETE(
  request: NextRequest,
  context: RouteContext,
) {
  try {
    const authenticated = await isAdminAuthenticated();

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

    const { id } = await context.params;

    const existingProduct = await prisma.product.findUnique({
      where: {
        id,
      },
      select: {
        id: true,
      },
    });

    if (!existingProduct) {
      return NextResponse.json(
        {
          message: "Produto não encontrado.",
        },
        {
          status: 404,
        },
      );
    }

    await prisma.product.delete({
      where: {
        id,
      },
    });

    return NextResponse.json({
      message: "Produto excluído com sucesso.",
    });
  } catch (error) {
    console.error("Erro ao excluir produto:", error);

    return NextResponse.json(
      {
        message: "Erro ao excluir produto.",
      },
      {
        status: 500,
      },
    );
  }
}
