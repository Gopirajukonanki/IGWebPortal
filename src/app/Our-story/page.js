import OurStory from "./component";

export async function generateMetadata() {
  const apiRoute = process.env.API_ROUTE; //api base url
  //function for getting page metadata
  var myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");
  var raw = JSON.stringify({ type: "ourStory" });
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
   console.log("product3",product)

  return {
    title: product?.metaTitle || "Our Story | Igniting Minds",
    description: product?.metaDesc || "Founded with Dr. APJ Abdul Kalam's visionary ethos, Igniting Minds Organization champions ecological conservation and environmental stewardship.",
    keywords: product?.metaKeyword || "Our Story, Igniting Minds, Dr. APJ Abdul Kalam, Environmental Conservation, Ecological Stewardship",
    openGraph: {
      title: product?.metaTitle || "Our Story | Igniting Minds",
      description: product?.metaDesc || "Founded with Dr. APJ Abdul Kalam's visionary ethos, Igniting Minds Organization champions ecological conservation and environmental stewardship.",
      images: `https://ignitingminds.org/images/Frame.png`,   // Add image field
    },
  };
}

export default function Page() {
  return <OurStory />;
}
