import Contactus from "./component"; //contact page component imported
import { formatTitle } from "@/app/utils/titleValidator";

export async function generateMetadata() {
  const apiRoute = process.env.API_ROUTE; //api base url
  //fetching metadetail of the page
  var myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");
  var raw = JSON.stringify({ type: "contactUs" });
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
  console.log("product",product)

  return {
    title: formatTitle(product?.metaTitle || "Contact Us | Igniting Minds"),
    description: product?.metaDesc || "Get in touch with Igniting Minds Organization. Contact us for inquiries about our environmental conservation initiatives, partnerships, and community programs.",
    keywords: product?.metaKeyword || "Contact Us, Igniting Minds, Environmental Conservation, Partnerships, Community Programs",
    openGraph: {
      title: formatTitle(product?.metaTitle || "Contact Us | Igniting Minds"),
      description: product?.metaDesc || "Get in touch with Igniting Minds Organization. Contact us for inquiries about our environmental conservation initiatives, partnerships, and community programs.",
      images: `https://ignitingminds.org/images/Frame.png`,   // Add image field
    },
  };
}

export default function Page() {
  return <Contactus />;
}
