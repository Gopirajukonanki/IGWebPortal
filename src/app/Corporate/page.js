import Corporate from "./component"; //corporate page component imported
import { formatTitle } from "@/app/utils/titleValidator";

export async function generateMetadata() {
  const apiRoute = process.env.API_ROUTE;
  //fetching metadata for corporate page
  var myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");
  var raw = JSON.stringify({ type: "corporate" });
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
  // console.log(product)

  return {
    title: formatTitle(product?.metaTitle || "Corporate | Igniting Minds"),
    description: product?.metaDesc,
    keywords: product?.metaKeyword,
    openGraph: {
      title: formatTitle(product?.metaTitle || "Corporate | Igniting Minds"),
      description: product?.metaDesc||"",
      images: `https://ignitingminds.org/images/Frame.png`,   // Add image field
    },
  };
}

export default function Page() {
  return <Corporate />;
}
