"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import SkeletonList from "@/app/components/skeletons/SkeletonList"; // skeleton list

export default function Bloglist() {
  const [bloglist, setBloglist] = useState(); //blog list variable
  const [loading, setLoading] = useState(true); //loading variable
  const apiRoute = process.env.NEXT_PUBLIC_API_ROUTE; //api base url
  const userId = "IGM_USER"; //user ID
  useEffect(() => {
    axios
      .post(
        `${apiRoute}/listallwebblog`,
        { userId: userId, catId: "" },
        { headers: { "Content-Type": "application/json" } }
      )
      .then(function (response) {
        setBloglist(response.data.Data);
        // console.log(response);
      })
      .then(setLoading(false));
  }, [apiRoute]);


  return (
    <>
      {loading ? (
        <SkeletonList count={6} imageHeight={200} />
      ) : (
        bloglist?.map((item, i) => {
          return (
            <div className="col-md-4 col-sm-6" key={item.id}>
              <div
                className="blog-box"
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.05)";
                  e.currentTarget.style.boxShadow =
                    "0 8px 16px rgba(0, 0, 0, 0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 8px rgba(0, 0, 0, 0.2)";
                }}
                style={{
                  backgroundColor: "#fff",
                  borderRadius: "8px",
                  boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
                  overflow: "hidden",
                  transition:
                    "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out",
                  cursor: "pointer",
                  width: "100%",
                  // maxWidth: "350px",
                }}
              >
                <Link href={`Blogs/${item.slug}`}>
                  <div className="blog-box-img">
                    <Image
                      src={item.webBlog_image}
                      alt={item.title}
                      width={500}
                      height={240}
                    />
                  </div>
                  <div
                    className="blog-box-content"
                    style={{ textAlign: "justify", height: "240px" }}
                  >
                    <h3 style={{ lineHeight: "1.3", WebkitLineClamp: 3 }}>
                      {item.webBlog_title}
                    </h3>
                    <h5
                      style={{
                        fontSize: "14px",
                        color: "#555",
                        marginBottom: "10px",
                        textAlign: "justify",
                        lineHeight: "1.3",
                      }}
                    >
                      {item.shortDescription}
                      {/* {extractPreview(item.webBlog_detail)} */}
                      {/* <div dangerouslySetInnerHTML={{ __html: item.webBlog_detail }} /> */}
                    </h5>

                    {/*----  {item.webBlog_detail? parse(`${item.webBlog_detail}`) : ''}-- */}
                  </div>
                  <div
                    style={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <p style={{ color: "darkOrange", paddingLeft: "12px" }}>
                      {" "}
                      {`${new Date(item.createdAt).getDate()}/${
                        new Date(item.createdAt).getMonth() + 1
                      }/${new Date(item.createdAt).getFullYear()}`}
                    </p>
                    <p
                      style={{
                        color: "gray",
                        paddingRight: "12px",
                        fontSize: "14px",
                      }}
                    >
                      {item.readTime} MIN READ
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          );
        })
      )}
    </>
  );
}
