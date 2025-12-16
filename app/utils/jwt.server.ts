// utils/jwt.server.ts

import jwt from "jsonwebtoken";

interface JwtPayload {
  userId: number;
  name: string;
  role: "HUMAN" | "ANGEL" | "CREATOR";
}

// Secret key for signing JWT tokens (use a strong, random secret in production)
const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";
const JWT_EXPIRATION = "1d"; // Token expiration (1 day)

export async function generateJwt({ userId, name, role }: JwtPayload) {
  const payload = { userId, name, role };
  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRATION });
  return token;
}

export async function verifyJwt(token: string) {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
    return decoded;
  } catch (err) {
    return null; // Invalid or expired token
  }
}
