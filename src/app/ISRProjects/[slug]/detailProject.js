"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import Footer from "@/app/components/footer";
import Image from "next/image";
import Link from "next/link";
import Header_new from "@/app/components/header_new";
import parse from "html-react-parser";
import ProjectdetailGallerycarousel from "@/app/components/project_detail_gallery_slider";
// No full-screen overlay loader; we'll use skeleton placeholders inline
import Projectmap from "@/app/components/projectMap";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";

export default function Projects({ params }) {
  const [projectDetail, setProjectDetail] = useState({});
  const [loading, setLoading] = useState(true);
  const [gallery, setGallery] = useState([]);
  const [treeList, setTreeList] = useState([]);
  const [showIcon, setShowIcon] = useState(true);

  const apiRoute = process.env.API_ROUTE || "";
  const userId = process.env.CLIENT_ID || "";

  useEffect(() => {
    const fetchProjectDetails = async () => {
      try {
        const response = await axios.post(
          `${apiRoute}/detailproject`,
          { userId, proId: params.slug },
          { headers: { "Content-Type": "application/json" } }
        );
        const data = response.data;
        setProjectDetail(data.Data || {});
        setGallery(data.imageGallery || []);
        setTreeList(data.treeList || []);
      } catch (error) {
        console.error("Error fetching project details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjectDetails();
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
      <div className="header-wrap">
        <Header_new />
      </div>

      {loading ? (
        <>
          <section style={{ paddingTop: "9%" }}>
            <div className="skeleton" style={{ height: 420, borderRadius: 12 }} />
          </section>
          <section className="other-page-cover">
            <div className="container">
              <div className="row">
                <div className="col-md-12">
                  <div className="other-page-head home-sec2-txt">
                    <div className="skeleton" style={{ height: 32, width: "60%", borderRadius: 8 }} />
                    <div style={{ height: 8 }} />
                    <div className="skeleton" style={{ height: 14, width: "40%", borderRadius: 6 }} />
                  </div>
                  <div className="other-page-box">
                    <div className="skeleton" style={{ height: 220, borderRadius: 12 }} />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      ) : (
        <>
          <section style={{ paddingTop: "9%" }}>
            {projectDetail?.image && (
              <Image
                priority={true}
                src={projectDetail.image}
                alt={projectDetail.name || "Project Image"}
                fill
              />
            )}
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
          <section className="other-page-cover">
            <div className="container">
              <div className="row">
                <div className="col-md-12">
                  <div className="other-page-head home-sec2-txt">
                    <h1 id="project-heading" className="sec-head">
                      {projectDetail?.name}
                    </h1>

                    <div
                      className="project-detail-contentbox-p"
                      style={{ fontWeight: "normal" }}
                    >
                      {projectDetail?.short_desc}
                    </div>
                  </div>
                  <div className="other-page-box">
                    <div className="project-detail-content">
                      <div className="project-detail-contentbox">
                        <div className="project-detail-contentbox-head">
                          <h3>Project Detail</h3>
                        </div>
                        <div className="project-detail-contentbox-p content-container">
                          {/* {parse(String(projectDetail.description || ""))} */}
                          <div dangerouslySetInnerHTML={{ __html: projectDetail.description }} />
                        </div>
                      </div>
                      <div className="row" >
                        <div className="col-md-6">
                          <h3>Project Location</h3>
                          <table className="table-responsive table table-bordered table-striped">
                            <tbody>
                              {[
                                { label: "Area", value: projectDetail.area },
                                {
                                  label: "District",
                                  value: projectDetail.district,
                                },
                                { label: "State / Union Territory", value: projectDetail.state },
                                {
                                  label: "Pincode",
                                  value: projectDetail.pincode,
                                },
                                {
                                  label: "Latitude",
                                  value: projectDetail.latitude,
                                },
                                {
                                  label: "Longitude",
                                  value: projectDetail.longitude,
                                },
                              ].map(
                                ({ label, value }, idx) =>
                                  value && (
                                    <tr key={idx}>
                                      <td>{label}</td>
                                      <td>{value}</td>
                                    </tr>
                                  )
                              )}
                            </tbody>
                          </table>
                        </div>
                        <div className="col-md-6">
                          <h3>Project Progress</h3>
                          <div className="project-progress-box">
                            <div className="project-progress-content">
                              <b>{projectDetail?.plantedTree}</b> trees out of{" "}
                              <b>{projectDetail?.totalTree}</b> trees planted
                            </div>
                            <div className="project-progress-slide">
                              <div
                                className="project-progress-length"
                                style={{
                                  width: `${
                                    projectDetail.totalTree > 0 
                                      ? ((projectDetail.plantedTree || 0) / projectDetail.totalTree) * 100 
                                      : 0
                                  }%`,
                                }}
                              ></div>
                            </div>
                          </div>
                          <Link
                            className="btn-circle"
                            href={`/PlantTree/${projectDetail?.projectId}`}
                            style={{
                              display: "inline-block",
                              marginTop: "10px",
                            }}
                          >
                            Plant Now
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {gallery.length > 0 && (
            <section
              className="project-detail-gallery-sec"
              style={{ marginBottom: "50px", paddingTop: "40px" }}
            >
              <div className="container">
                <ProjectdetailGallerycarousel galleryImage={gallery} />
              </div>
            </section>
          )}

          <section style={{ width: "100%", paddingBottom: "40px" }}>
            <div className="container">
              <div className="row">
                <div className="col-md-12">
                  {treeList.length > 0 && <Projectmap treeLoc={treeList} />}
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      <Footer />
    </>
  );
}
