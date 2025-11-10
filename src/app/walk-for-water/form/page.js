import React from "react";
import WalkforwaterForm from "./wfw";
export async function generateMetadata(req) {
  try {
    const host = req?.headers?.host || process.env.NEXT_PUBLIC_BASE_URL;
    const pathName = `${host}`;

    return {
      title:
        "Rain Water Harvesting Enquiry | Learn & Implement Sustainable Solutions",
      description:
        "Fill out our Rain Water Harvesting Enquiry Form to explore sustainable water conservation solutions. Get expert advice on installation, benefits, and cost-effective systems. Start saving water today!",
      openGraph: {
        title:
          "Rain Water Harvesting Enquiry | Learn & Implement Sustainable Solutions",
        description:
          "Fill out our Rain Water Harvesting Enquiry Form to explore sustainable water conservation solutions. Get expert advice on installation, benefits, and cost-effective systems. Start saving water today!",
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
  return <WalkforwaterForm />;
}
