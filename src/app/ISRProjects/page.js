import ISRProjects from "./component";
import { formatTitle } from "@/app/utils/titleValidator";

export async function generateMetadata({ params }, req) {
  try {
    const host =
      req?.headers?.host ||
      process.env.NEXT_PUBLIC_BASE_URL
    const pathName = `${host}/ISRProjects/${params.slug}`;
    const apiRoute = process.env.API_ROUTE;
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    var raw = JSON.stringify({ type: "ourProjects" });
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
    // console.log(product1)
    const product = await product1.Data;
    return {
      title: formatTitle(product?.metaTitle || "ISR Projects | Igniting Minds"),
      description: product?.metaDesc || "Discover Igniting Minds ISR projects that promote individual social responsibility and greener communities.",
      keywords: product?.metaKeyword || "ISR Projects, Igniting Minds, Social Responsibility, Green Initiatives",
      openGraph: {
        title: formatTitle(product?.metaTitle || "ISR Projects | Igniting Minds"),
        description: product?.metaDesc || "Discover Igniting Minds ISR projects that promote individual social responsibility and greener communities.",
        url: product?.url || pathName,
        type: "article",
        images: `https://ignitingminds.org/images/Frame.png`, 
      },
    };
  } catch (error) {
    console.error("Error fetching metadata:", error);
    const host = process.env.NEXT_PUBLIC_BASE_URL 
    return {
      title: formatTitle("ISR Projects | Igniting Minds"),
      description: "Discover Igniting Minds ISR projects that promote individual social responsibility and greener communities.",
      keywords: "ISR Projects, Igniting Minds, Social Responsibility, Green Initiatives",
      openGraph: {
        title: formatTitle("ISR Projects | Igniting Minds"),
        description: "Discover Igniting Minds ISR projects that promote individual social responsibility and greener communities.",
        url: `${host}/error`,
        type: "website",
      },
    };
  }
}

export default function Page() {
  return <ISRProjects />;
}
