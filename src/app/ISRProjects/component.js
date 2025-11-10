"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import Footer from "@/app/components/footer"; //footer component
import Image from "next/image";
import Link from "next/link";
import Header_new from "@/app/components/header_new"; //header component
import Projectmap from "@/app/components/listProjectMap"; //project map component imported
import LoaderWhite from "@/app/components/LoaderWhite";

export default function ISRProjects() {
  const apiRoute = process.env.API_ROUTE; //api base url
  const userId = process.env.CLIENT_ID; //user id

  const [projectlist, setProjectlist] = useState([]); //listing all project list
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
    //fetching all project list api
    setLoading(true);
    axios
      .post(
        `${apiRoute}/listproject`,
        { userId: userId },
        { headers: { "Content-Type": "application/json" } }
      )
      .then(function (response) {
        setProjectlist(response.data.Data);
        setLoading(false);
      })
      .catch(function (error) {
        console.error("Error fetching ISR projects:", error);
        setLoading(false);
      });
  }, [apiRoute, userId]);

  return (
    <>
      {loading && <LoaderWhite />}
      <div id="handler-first"></div>

      <div
        style={{
          position: "sticky",
          top: "0", // Adjust to where you want it to stick relative to the viewport
          zIndex: 1000, // Ensure it stays above other content
          backgroundColor: "#fff", // Optional: Set background to avoid transparency issues
        }}
      >
        {/* header */}
        <Header_new />
      </div>

      <section className="other-page-cover">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="other-page-head">
                <h1 className="secpro-head">ISR Projects</h1>
                <div className="subheading-head">
                  <p>Individual Social Responsibility Projects</p>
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
                            <Link href={`/ISRProjects/${item.projectId}`}>
                              <Image src={item.image} alt={item.name} fill />
                            </Link>
                          </div>
                        </div>
                        <div
                          className="col-md-6"
                          // style={{
                          //   flex: "1", // Ensures the text container takes up remaining space
                          //   paddingLeft: "20px", // Adds space between the image and text
                          // }}
                        >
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
                                      item.totalTree > 0 
                                        ? (item.plantedTree / item.totalTree) * 100 
                                        : 0
                                    }%`, // Dynamically adjusting progress bar with error handling
                                  }}
                                ></div>
                              </div>
                            </div>

                            <p>{item.short_desc}</p>
                            <div style={{ display: "flex", gap: "20px" }}>
                            <div className="governance-social-media">
                              <Link
                               className="btn-circle"
                                href={`/ISRProjects/${item.projectId}`}
                                style={{
                                  display: "inlineBlock",
                                  marginTop: "50px",
                                }}
                              >
                                Read More
                              </Link>
                            </div>

                            <div className="governance-social-media">
                              <Link
                                className="btn-circle"
                                href={`/PlantTree/${item.projectId}`}
                                style={{
                                  display: "inlineBlock",
                                }}
                              >
                                Plant Now
                              </Link>
                            </div>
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
      {/* footer */}
      <Footer />
    </>
  );
}
