import { useLoaderData } from "@remix-run/react";

export const loader = async () => {
  console.log("In v1 main loader");

  return new Response(
    JSON.stringify({
      data: "hii",
    }),
  );
};

export default function Index() {
  const data = useLoaderData<typeof loader>();
  return <div className="">{data} </div>;
}
