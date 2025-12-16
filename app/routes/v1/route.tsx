// THIS FILE WORKS AS A MIDDLEWARE FOR ALL THE CHILD ROUTES

import { LoaderFunction, redirect } from "@remix-run/node";
import { Outlet } from "@remix-run/react";

import SideNavBar from "~/components/Sidebar";
import { verifyAuthCookie } from "~/utils/auth.server";

export const loader: LoaderFunction = async ({ request }) => {
  const url = new URL(request.url);
  const cookieHeader = request.headers.get("Cookie");
  const pathname = url.pathname;

  const user = await verifyAuthCookie(cookieHeader);
  if (!user) return redirect("/");
  if (pathname === "/v1" || pathname === "/v1/") {
    return redirect("/v1/dashboard");
  }
  return null;
};

export default function V1Layout() {
  return (
    <div className="flex h-screen">
      <SideNavBar />
      <Outlet />
    </div>
  );

  // return <Outlet />;
}
