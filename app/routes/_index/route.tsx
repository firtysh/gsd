import {
  ActionFunction,
  ActionFunctionArgs,
  redirect,
  type LoaderFunction,
  type MetaFunction,
} from "@remix-run/node";
import { Form, useLoaderData } from "@remix-run/react";

import ThemeToggleButton from "~/components/ThemeToggleButton";
import classes from "~/styles/Background.module.css";
import { login, register, verifyAuthCookie } from "~/utils/auth.server";
import { introCookie } from "~/utils/cookies.server";

import { AuthenticationForm } from "./AuthenticationForm";
import Intro from "./Intro";

export const meta: MetaFunction = () => {
  return [
    { title: "GSD | GET SHIT DONE" },
    { name: "description", content: "Welcome to GSD!" },
  ];
};

export const loader: LoaderFunction = async ({ request }) => {
  const cookieHeader = request.headers.get("Cookie");
  const intro_cookie = (await introCookie.parse(cookieHeader)) || {};
  if (await verifyAuthCookie(cookieHeader)) return redirect("v1/dashboard");

  const hasSeenIntro = intro_cookie.hasSeenIntro || false;

  return new Response(JSON.stringify({ hasSeenIntro }), {
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const action: ActionFunction = async ({
  request,
}: ActionFunctionArgs) => {
  const formData = await request.formData();
  const data = JSON.parse(formData.get("data") as string);
  const type = formData.get("type");
  if (type === "login") {
    return await login(data.email, data.password);
  } else if (type === "register") {
    return await register(data.email, data.password, data.name);
  }
  return new Response("OK", {
    headers: {
      "Set-Cookie": await introCookie.serialize({ hasSeenIntro: true }),
    },
  });
};

export default function Index() {
  const { hasSeenIntro } = useLoaderData<typeof loader>();

  if (!hasSeenIntro) {
    return (
      <Form method="post" navigate={false}>
        <Intro />
      </Form>
    );
  }

  return (
    <div
      className={`relative flex h-full min-h-screen w-full items-center justify-center p-4 ${classes.dotted_gradient}`}
    >
      <div className="absolute right-4 top-4">
        <ThemeToggleButton />
      </div>
      <AuthenticationForm />
    </div>
  );
}
