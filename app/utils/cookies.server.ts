import { createCookie } from "@remix-run/node";

export const introCookie = createCookie("intro-shown", {
  httpOnly: true,
  maxAge: 365 * 24 * 60 * 60,
  // maxAge: 0,
});

export const jwtCookie = createCookie("auth_token", {
  httpOnly: true, // Make sure it's HTTP-only
  maxAge: 60 * 60 * 24, // Token expiry in 1 day
  secure: process.env.NODE_ENV === "production", // Use secure cookies in production
  sameSite: "lax",
});
