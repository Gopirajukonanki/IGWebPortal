/* Server layout for Gallery slug pages to provide metadata per initiative */

export async function generateMetadata({ params }) {
  const rawSlug = params?.slug || "gallery";
  const readable = String(rawSlug)
    .replace(/-/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (m) => m.toUpperCase());

  const title = `Gallery | Igniting Minds`;
  const description = `Explore albums, images, videos, news and press by Igniting Minds.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [
        {
          url: "/images/Frame.png",
        },
      ],
    },
  };
}

export default function GallerySlugLayout({ children }) {
  return children;
}






