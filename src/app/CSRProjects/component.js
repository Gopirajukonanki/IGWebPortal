"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import Footer from "@/app/components/footer"; //footer component imported
import Image from "next/image";
import Link from "next/link";
import Header_new from "@/app/components/header_new"; //header component imported
import Projectmap from "@/app/components/listProjectMap"; //listing of all project component with google map imported
import LoaderWhite from "@/app/components/LoaderWhite";

export default function Projects() {
  const apiRoute = process.env.API_ROUTE; //api base url
  const userId = process.env.CLIENT_ID; //user id
  const [projectlist, setProjectlist] = useState([]);
  //const [treeList, setTreeList] = useState([])
  const [loading, setLoading] = useState(true);
  const [paddingTop, setPaddingTop] = useState("0px");

  useEffect(() => {
    const handleResize = () => {
      setPaddingTop(window.innerWidth <= 768 ? "20px" : "0px"); // 20px padding for mobile
    };

    handleResize(); // Check initially
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  useEffect(() => {
    //fetching all csr project list
    setLoading(true);
    axios
      .post(
        `${apiRoute}/listCSRproject`,
        { userId: userId },
        { headers: { "Content-Type": "application/json" } }
      )
      .then(function (response) {
        setProjectlist(response.data.Data);
        setLoading(false);
      })
      .catch(function (error) {
        console.error("Error fetching CSR projects:", error);
        setLoading(false);
      });
  }, [apiRoute, userId]);

  return (
    <>
      {loading && <LoaderWhite />}
      <div id="handler-first"></div>

      <div style={{
          position: "sticky",
          top: "0", // Adjust to where you want it to stick relative to the viewport
          zIndex: 1000, // Ensure it stays above other content
          backgroundColor: "#fff", // Optional: Set background to avoid transparency issues
        }}>
        {/* header component */}
        <Header_new />
      </div>

      <section className="other-page-cover">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div>
                <h1 className="secpro-head">CSR Projects</h1>
                <div>
                  <p className="subheading-head">
                    Corporate Social Responsibility Projects
                  </p>
                </div>
              </div>
              <section className="" style={{ marginBottom: "50px" }}>
                <div className="container">
                  <div className="row">
                    <div className="col-md-12">
                      {!loading && projectlist && projectlist.length > 0 ? (
                        <Projectmap treeLoc={projectlist} />
                      ) : null}
                    </div>
                  </div>
                </div>
              </section>

              <div className="other-page-box">
                {!loading && projectlist &&
                  projectlist?.map((item, i) => {
                    return (
                      <div
                        className="row patron-space"
                        key={item._id + i}
                        vall={i + 1}
                        style={{ marginBottom: "60px" }}
                      >
                        {/*  det={i %  2 === 0} */}
                        <div className="col-md-6">
                          <div
                            style={{
                              flex: "1", // Ensures the image and text take up equal width
                              objectFit: "cover",
                              height: "300px",
                              overflow: "hidden",
                              borderRadius: "20px", // Rounded corners for the image container
                            }}
                          >
                            <Link href={`/CSRProjects/${item.projectId}`}>
                              {" "}
                              <Image src={item.image} alt={item.name} fill />
                            </Link>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="home-sec2-txt patron-edit text-align-left">
                            <h2
                              className="isr-image-name"
                              style={{ paddingTop }}
                            >
                              {item.name}
                            </h2>
                            <div className="project-progress-box">
                              <div className="project-progress-content">
                                <b>{item.plantedTree}</b> trees out of{" "}
                                <b>{item.totalTree}</b> trees planted
                              </div>
                              <div className="project-progress-slide">
                                <div
                                  className="project-progress-length"
                                  style={{
                                    width: `${
                                      (item.plantedTree / item.totalTree) * 100
                                    }%`,
                                  }}
                                ></div>
                              </div>
                            </div>
                            <p>{item.short_desc}</p>
                            <div className="governance-social-media">
                              <Link
                                className="btn-circle"
                                href={`/CSRProjects/${item.projectId}`}
                                style={{
                                  display: "inlineBlock",
                                  marginTop: "50px",
                                }}
                              >
                                Read More
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
          })}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* footer component */}
      <Footer />
    </>
  );
}
