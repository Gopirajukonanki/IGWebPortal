import Greenindiachallenge from "./component";
import { formatTitle } from "@/app/utils/titleValidator";

export async function generateMetadata() {
  const apiRoute = process.env.API_ROUTE; //api base url
  //fetching metadata for grreen india challenge page
  var myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");
  var raw = JSON.stringify({ type: "greenIndiaChallenge" });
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
    title: formatTitle(product?.metaTitle || "Green India Challenge | Igniting Minds"),
    description: product?.metaDesc || "Join the Green India Challenge and contribute to planting 1 Billion trees and increasing green cover across India. Plant a tree and join the change!",
    keywords: product?.metaKeyword || "Green India Challenge, Tree Planting, Environmental Conservation, Igniting Minds, Climate Action",
    openGraph: {
      title: formatTitle(product?.metaTitle || "Green India Challenge | Igniting Minds"),
      description: product?.metaDesc || "Join the Green India Challenge and contribute to planting 1 Billion trees and increasing green cover across India. Plant a tree and join the change!",
      images: `https://ignitingminds.org/images/Frame.png`,   // Add image field
    },
  };
}

export default function Page() {
  return <Greenindiachallenge />;
}
