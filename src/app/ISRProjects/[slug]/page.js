import React from "react";
import Projects from "./detailProject";

export async function generateMetadata({ params }, req) {
  const userId = process.env.CLIENT_ID || "";
  try {
    const host = req?.headers?.host || process.env.NEXT_PUBLIC_BASE_URL;
    const pathName = `${host}/ISRProjects/${params.slug}`;
    const apiRoute = process.env.API_ROUTE;
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({ userId: userId, proId: params.slug });

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow",
      cache: "no-store", // Ensure no caching for the fetch request
    };

    const response = await fetch(`${apiRoute}/detailproject`, requestOptions);

    if (!response.ok) {
      throw new Error("API request failed");
    }

    const product1 = await response.json();
    const product = product1?.Data;
    return {
      title: product?.name,
      openGraph: {
        title: product?.name,
        url: product?.url || pathName,
        type: "article",
        images: product?.image,
      },
    };
  } catch (error) {
    console.error("Error fetching metadata:", error);
    const host = process.env.NEXT_PUBLIC_BASE_URL;
    return {
      title: "Error",
      description: "An error occurred while generating metadata",
      keywords: "error",
      openGraph: {
        title: "Error",
        description: "An error occurred while generating metadata",
        url: `${host}/error`,
        type: "website",
        images: `${host}/default-image.jpg`,
      },
    };
  }
}
const page = ({ params }) => {
  return (
    <div>
      <Projects params={params} />
    </div>
  );
};

export default page;
