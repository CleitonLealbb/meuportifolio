import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/src/lib/prisma";
import { verifyAdminSession } from "@/src/lib/admin-auth";

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      where: {
        active: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(products);
  } catch (error) {
    console.error("Erro ao buscar produtos públicos:", error);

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

function createSlug(name: string) {
  const normalizedName = name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return `${normalizedName || "produto"}-${crypto.randomUUID()}`;
}

export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("admin_session")?.value;
    const authenticated = await verifyAdminSession(token);

    if (!authenticated) {
      return NextResponse.json(
        { message: "Não autorizado." },
        { status: 401 },
      );
    }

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

    if (!name || !image || !store || !category || !productUrl || !affiliateUrl) {
      return NextResponse.json(
        { message: "Preencha todos os campos obrigatórios." },
        { status: 400 },
      );
    }

    const parsedPrice = parsePrice(price);
    const parsedOldPrice = parsePrice(oldPrice);

    if (parsedPrice === undefined || parsedOldPrice === undefined) {
      return NextResponse.json(
        { message: "Preço inválido." },
        { status: 400 },
      );
    }

    const product = await prisma.product.create({
      data: {
        name,
        slug: createSlug(name),
        description: description || null,
        image,
        price: parsedPrice,
        oldPrice: parsedOldPrice,
        store,
        category,
        productUrl,
        affiliateUrl,
        featured: Boolean(featured),
        active: typeof active === "boolean" ? active : true,
      },
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error("Erro ao cadastrar produto:", error);

    return NextResponse.json(
      { message: "Erro ao cadastrar produto." },
      { status: 500 },
    );
  }
}
