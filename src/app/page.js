import Home from "@/app/components/homeClientComponent"; //import home page content
import { formatTitle } from "@/app/utils/titleValidator";
export async function generateMetadata(req) {
  try {
    const host =
      req?.headers?.host ||
      process.env.NEXT_PUBLIC_BASE_URL 
    const pathName = `${host}`;
    const apiRoute = process.env.API_ROUTE;
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    var raw = JSON.stringify({ type: "homePage" });
    var requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow",
      cache: "no-store",
    };
    const product1 = await fetch(`${apiRoute}/metaDetail`, requestOptions).then(
      (response) => response.json()
    );

    const product = await product1.Data;
    console.log("pri",product)
    console.log("pridwdwd",product1)
    return {
      title: formatTitle(product?.metaTitle || "Igniting Minds – Environmental Conservation"),
      description: product?.metaDesc || "Join Igniting Minds to plant trees, support sustainability, and drive environmental action across India.",
      openGraph: {
        title: formatTitle(product?.metaTitle || "Igniting Minds – Environmental Conservation"),
        description: product?.metaDesc||"Join Igniting Minds to plant trees, support sustainability, and drive environmental action across India.",
        url: product?.url || pathName,
        images: `https://ignitingminds.org/images/Frame.png`,   // Add image field
      },
    };
  } catch (error) {
    const host = process.env.NEXT_PUBLIC_BASE_URL;
    return {
      title: formatTitle("Igniting Minds – Environmental Conservation"),
      description: "Join Igniting Minds to plant trees, support sustainability, and drive environmental action across India.",
      openGraph: {
        title: formatTitle("Igniting Minds – Environmental Conservation"),
        description: "Join Igniting Minds to plant trees, support sustainability, and drive environmental action across India.",
        url: `${host}/error`,
        images: `https://ignitingminds.org/images/Frame.png`,  // Fallback image on error
      },
    };
  }
}

export default function Page() {
  //returning a home page component
  return <Home />;
}
