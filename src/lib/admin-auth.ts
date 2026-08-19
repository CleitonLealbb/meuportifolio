import { SignJWT, jwtVerify } from "jose";

const secret = process.env.ADMIN_SESSION_SECRET;

if (!secret) {
  throw new Error("ADMIN_SESSION_SECRET não configurada.");
}

const key = new TextEncoder().encode(secret);

export async function createAdminSession() {
  return new SignJWT({
    role: "admin",
  })
    .setProtectedHeader({
      alg: "HS256",
    })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(key);
}

export async function verifyAdminSession(token?: string) {
  if (!token) {
    return false;
  }

  try {
    const { payload } = await jwtVerify(token, key);

    return payload.role === "admin";
  } catch {
    return false;
  }
}