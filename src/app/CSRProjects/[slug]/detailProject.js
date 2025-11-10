"use client";
import { useState, useEffect } from "react";
import axios from "axios";

import Footer from "@/app/components/footer";
import Image from "next/image";
import Header_new from "@/app/components/header_new"; //header component imported
import parse from "html-react-parser";
import ProjectdetailGallerycarousel from "@/app/components/project_detail_gallery_slider"; //project gallery carousel component imported
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import Projectmap from "@/app/components/projectMap"; //project detail component with google map location imported

export default function Projects({ params }) {
  const [projectdetail, setProjectDetail] = useState({});
  const [loading, setLoading] = useState(true);
  const [gallery, setGallery] = useState([]);
  const [treeList, setTreeList] = useState([]);
  const [showIcon, setShowIcon] = useState(true);
  const apiRoute = process.env.API_ROUTE; //api base url
  //const userId = process.env.USER_ID;
  const userId = process.env.NEXT_PUBLIC_CLIENT_ID; //user id
  // console.log(userId)
  useEffect(() => {
    //fetching project detail data
    axios
      .post(
        `${apiRoute}/detailCSRproject`,
        { userId: userId, proId: `${params.slug}` },
        { headers: { "Content-Type": "application/json" } }
      )
      .then(function (response) {
        setProjectDetail(response.data.Data); //setting project detail information
        setGallery(response.data.imageGallery); //setting project gallery images
        setTreeList(response.data.treeList); //setting tree list data
        //setTreeList(trees)
        setLoading(false);
        // console.log(response)
      })
      .then(setLoading(false));
    // console.log(treeList)
    // console.log(projectdetail)
  }, [apiRoute, params.slug, userId]);
  useEffect(() => {
    const handleScroll = () => {
      setShowIcon(window.scrollY === 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToProjectHeading = () => {
    const headingElement = document.getElementById("project-heading");
    if (headingElement) {
      const headerOffset = 150; // Height of fixed header or desired offset
      const elementPosition = headingElement.getBoundingClientRect().top;
      const offsetPosition = window.scrollY + elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <div id="handler-first"></div>

      <div
        style={{
          position: "sticky",
          top: "0", // Adjust to where you want it to stick relative to the viewport
          zIndex: 1000, // Ensure it stays above other content
          backgroundColor: "#fff", // Optional: Set background to avoid transparency issues
        }}
      >
        {/* header component */}
        <Header_new />
      </div>

      {loading ? (
        <>
          <section>
            <div className="skeleton" style={{ height: 420, borderRadius: 12 }} />
          </section>
          <section id="project-heading" className="other-page-cover">
            <div className="container">
              <div className="row">
                <div className="col-md-12">
                  <div className="other-page-head home-sec2-txt">
                    <div className="skeleton" style={{ height: 32, width: "60%", borderRadius: 8 }} />
                    <div style={{ height: 8 }} />
                    <div className="skeleton" style={{ height: 14, width: "40%", borderRadius: 6 }} />
                  </div>
                  <div className="other-page-box">
                    <div className="row">
                      <div className="col-md-12">
                        <div className="skeleton" style={{ height: 220, borderRadius: 12 }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      ) : (
        <>
          <section>
            <Image src={projectdetail?.image} alt={projectdetail?.name} fill />
            {showIcon && (
              <div
                style={{
                  position: "fixed",
                  bottom: "20px",
                  right: "20px",
                  cursor: "pointer",
                  animation: "bounce 2s infinite",
                  backgroundColor: "#fff",
                  borderRadius: "20%",
                  border: "solid 1px gray",
                  padding: "8px",
                  boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
                  zIndex: 1000,
                }}
                onClick={scrollToProjectHeading}
              >
                <ArrowDownwardIcon
                  style={{ fontSize: "30px", color: "#000" }}
                />
              </div>
            )}

            <style jsx>{`
              @keyframes bounce {
                0%,
                20%,
                50%,
                80%,
                100% {
                  transform: translateY(0);
                }
                40% {
                  transform: translateY(-10px);
                }
                60% {
                  transform: translateY(-5px);
                }
              }
            `}</style>
          </section>

          <section id="project-heading" className="other-page-cover">
            <div className="container">
              <div className="row">
                <div className="col-md-12">
                  <div className="other-page-head home-sec2-txt">
                    <h1 className="sec-head">{projectdetail?.name}</h1>
                    <div
                      className="project-detail-contentbox-p"
                      style={{ fontWeight: "normal" }}
                    >
                      {projectdetail?.short_desc}
                    </div>
                  </div>
                  <div className="other-page-box">
                    <div className="row">
                      <div className="col-md-12">
                        <div className="project-detail-content">
                          <div className="project-detail-contentbox">
                            <div className="project-detail-contentbox-head">
                              <h3>Project Detail</h3>
                            </div>
                            <div className="project-detail-contentbox-p content-container">
                              {/* {parse(String(projectdetail.description))} */}
                              <div
                                dangerouslySetInnerHTML={{
                                  __html: projectdetail.description,
                                }}
                              />
                            </div>
                          </div>

                          <div className="row">
                            <div className="col-md-6">
                              <h3 style={{ marginTop: "0" }}>
                                Project Location
                              </h3>
                              <table className="table-responsive table table-bordered table-striped">
                                <tbody>
                                  <tr>
                                    <td>Area</td>
                                    <td>{projectdetail?.area}</td>
                                  </tr>
                                  <tr>
                                    <td>District</td>
                                    <td>{projectdetail?.district}</td>
                                  </tr>
                                  <tr>
                                    <td>State / Union Territory</td>
                                    <td>{projectdetail?.state}</td>
                                  </tr>
                                  <tr>
                                    <td>Pincode</td>
                                    <td>{projectdetail?.pincode}</td>
                                  </tr>
                                  <tr>
                                    <td>Latitude</td>
                                    <td>{projectdetail?.latitude}</td>
                                  </tr>
                                  <tr>
                                    <td>Longitude</td>
                                    <td>{projectdetail?.longitude}</td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>

                            <div className="col-md-6">
                              <h3 style={{ marginTop: "0" }}>
                                Project Progress
                              </h3>
                              <div className="project-progress-box">
                                <div className="project-progress-content">
                                  <b>{projectdetail?.plantedTree}</b> trees out
                                  of <b>{projectdetail?.totalTree}</b> trees
                                  planted
                                </div>
                                <div className="project-progress-slide">
                                  <div
                                    className="project-progress-length"
                                    style={{
                                      width: `${
                                        projectdetail.totalTree > 0 
                                          ? (projectdetail.plantedTree / projectdetail.totalTree) * 100 
                                          : 0
                                      }%`,
                                    }}
                                  ></div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {gallery.length > 0 ? (
            <section
              className="project-detail-gallery-sec"
              style={{ marginBottom: "50px" }}
            >
              <div className="container">
                <div className="project-detail-gallery-sec-box">
                  <div className="row">
                    <div className="col-md-12">
                      <div className=" sec-head">Gallery</div>
                    </div>
                    <div className="col-md-12">
                      {/* project gallery carousel */}
                      <ProjectdetailGallerycarousel galleryImage={gallery} />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          ) : (
            ""
          )}

          <section
            className=""
            style={{ width: "100%", paddingBottom: "40px" }}
          >
            <div className="container">
              <div className="row">
                <div className="col-md-12">
                  {treeList.length > 0 ? <Projectmap treeLoc={treeList} /> : ""}
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* footer */}
      <Footer />
    </>
  );
}
