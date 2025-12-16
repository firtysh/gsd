import { createUser, verifyLogin } from "~/models/user.server";

import { jwtCookie } from "./cookies.server";
import { generateJwt, verifyJwt } from "./jwt.server";

export const login = async (email: string, password: string) => {
  // Authenticate the user using email and password
  // Return a JWT token if successful
  const user = await verifyLogin(email, password);
  if (!user)
    return new Response(JSON.stringify({ error: "Invalid Credentials" }), {
      status: 401,
      headers: {
        "Content-Type": "application/json",
      },
    });

  const token = await generateJwt({
    userId: user.id,
    name: user.name,
    role: user.role,
  });
  return new Response("OK", {
    headers: {
      "Set-Cookie": await jwtCookie.serialize({ token }),
    },
  });
};

export const register = async (
  email: string,
  password: string,
  name: string,
) => {
  const user = await createUser({ email, password, name });
  if ("id" in user) {
    const token = await generateJwt({
      userId: user.id,
      name: user.name,
      role: user.role,
    });
    return new Response("OK", {
      headers: {
        "Set-Cookie": await jwtCookie.serialize({ token }),
      },
    });
  } else {
    return new Response(JSON.stringify({ error: user.error }), {
      status: 400,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }
};

export const verifyAuthCookie = async (cookieHeader: string | null) => {
  const jwt_cookie = (await jwtCookie.parse(cookieHeader)) || {};
  if (!jwt_cookie || !jwt_cookie?.token) return false;
  const decoded = await verifyJwt(jwt_cookie.token);
  return decoded ?? false;
};
