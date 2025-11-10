import Header_new from "@/app/components/header_new";
import Footer from "@/app/components/footer";
import { formatTitle } from "@/app/utils/titleValidator";

export const metadata = {
  title: formatTitle("Blogs | Igniting Minds"),
  description: "Explore our library of blogs showcasing ideas we believe in...",
  openGraph: {
    title: formatTitle("Blogs | Igniting Minds"),
    description: "Explore our library of blogs showcasing ideas we believe in...",
    images: "https://ignitingminds.org/images/Frame.png",
  },
};

export default function BlogsLayout({ children }) {
  return (
    <>
     
      {children}
     
    </>
  );
}
