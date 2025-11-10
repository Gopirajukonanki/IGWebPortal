import Walkforwater from "./component"; //main page component imported
import { formatTitle } from "@/app/utils/titleValidator";

export async function generateMetadata() {
  const apiRoute = process.env.API_ROUTE; //api base url
  //fetching function for page metadata
  var myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");
  var raw = JSON.stringify({ type: "walkForWater" });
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
    title: formatTitle(product?.metaTitle || "Walk for Water | Igniting Minds"),
    description: product?.metaDesc || "Join Walk For Water initiative to unite communities nationwide, promoting responsible water stewardship and fostering a shared sense of global accountability.",
    keywords: product?.metaKeyword || "Walk for Water, Water Conservation, Igniting Minds, Environmental Stewardship",
    openGraph: {
      title: formatTitle(product?.metaTitle || "Walk for Water | Igniting Minds"),
      description: product?.metaDesc || "Join Walk For Water initiative to unite communities nationwide, promoting responsible water stewardship and fostering a shared sense of global accountability.",
      images: `https://ignitingminds.org/images/Frame.png`,   // Add image field
    },
  };
}

export default function Page() {
  return <Walkforwater />;
}
