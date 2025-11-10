import React from "react";
import Joinwalkwater from "./form";
import { formatTitle } from "@/app/utils/titleValidator";
export async function generateMetadata(req) {
  try {
    const host = req?.headers?.host || process.env.NEXT_PUBLIC_BASE_URL;
    const pathName = `${host}`;

    return {
      title: formatTitle("Join The Blue Revolution | Take a Stand for Water Conservation"),
      description:
        "Be a part of the Blue Revolution! Pledge to conserve water, promote rainwater harvesting, and create a sustainable future. Take action today for a water-secure tomorrow!",
      openGraph: {
        title: formatTitle("Join The Blue Revolution | Take a Stand for Water Conservation"),
        description:
          "Be a part of the Blue Revolution! Pledge to conserve water, promote rainwater harvesting, and create a sustainable future. Take action today for a water-secure tomorrow!",
        images: `https://ignitingminds.org/images/Frame.png`, // Dynamically set image here
      },
    };
  } catch (error) {
    const host = process.env.NEXT_PUBLIC_BASE_URL;
    return {
      title: "Error",
      description: "Error",
      openGraph: {
        title: "Error",
        description: "Error",
        url: `${host}/error`,
        images: "https://ignitingminds.org/images/about-1.png", // Fallback image
      },
    };
  }
}
export default function Page() {
  return <Joinwalkwater />;
}
