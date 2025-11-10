"use client";

// import Bloglist from "./blogList"; // Import all blog list
import Footer from "@/app/components/footer"; // Footer
import Header_new from "@/app/components/header_new"; // Header
import axios from "axios";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Blogs({params}) {
  const [bloglist, setBloglist] = useState([]); // Blog list variable
  const [loading, setLoading] = useState(true); // Loading variable
  const apiRoute = process.env.API_ROUTE; // API base URL
  const userId = "IGM_USER"; // User ID

  // Fetch blog list based on stored category ID
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await axios.post(
          `${apiRoute}/listallwebblog`,
          {
            userId,
            catId: params.slug1,
          },
          { headers: { "Content-Type": "application/json" } }
        );
        setBloglist(response.data);
      } catch (error) {
        console.error("Error fetching blog list:", error);
      } finally {
        setLoading(false);
      }
    };

    if (params.slug1) {
      fetchBlogs();
    }
  }, [apiRoute,params.slug1]);

  return (
    <>
      {/* Sticky Header */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 1000,
          backgroundColor: "#fff",
        }}
      >
        <Header_new />
      </div>
      <div className="desktop-div">
        <section className="project-detail-sec home-sec1">
          <div className="container">
            <div className="">
              <div className="row">
                <div className="col-md-12" style={{ paddingTop: "20px" }}>
                  <div className="sec-head">
                    {bloglist ? bloglist?.catName : "Blogs"}
                  </div>
                  <p
                    style={{
                      textAlign: "center",
                      fontSize: "16px",
                      fontWeight: "600",
                      marginTop: "-20px",
                      marginBottom: "40px",
                    }}
                  >
                    {bloglist
                      ? ""
                      : "This library of blogs displays the ideas we believe in, the changes we want to bring in, and our take on various social issues restricting our growth as a society."}
                  </p>
                </div>
              </div>

              {bloglist?.Data &&
                bloglist?.Data.length > 0 &&
                bloglist?.Data.map((item, index) => (
                  <div className="col-md-4 col-sm-6" key={index}>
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
                      <Link href={`/Blogs/${item.slug}`}>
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
                          </h5>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                          }}
                        >
                          <p
                            style={{ color: "darkOrange", paddingLeft: "12px" }}
                          >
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
                ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
