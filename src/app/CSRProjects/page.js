import CSRprojects from "./component"; //csr project page component imported
import { formatTitle } from "@/app/utils/titleValidator";

export async function generateMetadata({ params }, req) {
  try {
    const host =
      req?.headers?.host ||
      process.env.NEXT_PUBLIC_BASE_URL
    const pathName = `${host}/CSRProjects/${params.slug}`;
    const apiRoute = process.env.API_ROUTE;
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    var raw = JSON.stringify({ type: "CSRprojects" });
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
    return {
      title: formatTitle(product?.metaTitle || "CSR Projects | Igniting Minds"),
      description: product?.metaDesc || "Explore Igniting Minds CSR projects driving reforestation, sustainability, and community impact.",
      keywords: product?.metaKeyword || "CSR Projects, Igniting Minds, Sustainability, Reforestation",
      openGraph: {
        title: formatTitle(product?.metaTitle || "CSR Projects | Igniting Minds"),
        description: product?.metaDesc || "Explore Igniting Minds CSR projects driving reforestation, sustainability, and community impact.",
        url: product?.url || pathName,
        type: "article",
        images: `https://ignitingminds.org/images/Frame.png`, 
      },
    };
  } catch (error) {
    console.error("Error fetching metadata:", error);
    const host = process.env.NEXT_PUBLIC_BASE_URL 
    return {
      title: formatTitle("CSR Projects | Igniting Minds"),
      description: "Explore Igniting Minds CSR projects driving reforestation, sustainability, and community impact.",
      keywords: "CSR Projects, Igniting Minds, Sustainability, Reforestation",
      openGraph: {
        title: formatTitle("CSR Projects | Igniting Minds"),
        description: "Explore Igniting Minds CSR projects driving reforestation, sustainability, and community impact.",
        url: `${host}/error`,
        type: "website",
      },
    };
  }
}
export default function Page() {
  return <CSRprojects />;
}
