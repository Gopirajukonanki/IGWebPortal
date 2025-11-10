import WalkforNature from "./component";
import { formatTitle } from "@/app/utils/titleValidator";

export async function generateMetadata() {
  const apiRoute = process.env.API_ROUTE; //api base url
  //fetching main page metadata
  var myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");
  var raw = JSON.stringify({ type: "walkForNature" });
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
    title: formatTitle(product?.metaTitle || "Walk for Nature | Igniting Minds"),
    description: product?.metaDesc || "Join Walk for Nature and step into a greener future. Earn eco-coins for every step, track progress in our app, and achieve health and planet goals.",
    keywords: product?.metaKeyword || "Walk for Nature, Eco-coins, Health Goals, Environmental Impact, Igniting Minds",
    openGraph: {
      title: formatTitle(product?.metaTitle || "Walk for Nature | Igniting Minds"),
      description: product?.metaDesc || "Join Walk for Nature and step into a greener future. Earn eco-coins for every step, track progress in our app, and achieve health and planet goals.",
      images: `https://ignitingminds.org/images/Frame.png`,   // Add image field
    },
  };
}

export default function Page() {
  return <WalkforNature />;
}
