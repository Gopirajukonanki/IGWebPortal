import React from 'react'
import Thankyou from './thankyou';
export async function generateMetadata(req) {
  try {
    const host = req?.headers?.host || process.env.NEXT_PUBLIC_BASE_URL;
    const pathName = `${host}`;

    return {
      title:
        "Thank you for submitting the volunteering form for Igniting Minds Organization!",
      openGraph: {
        title:
          "Thank you for submitting the volunteering form for Igniting Minds Organization!",
        images: `https://ignitingminds.org/images/Frame.png`,  // Dynamically set image here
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
  return <Thankyou />;
}