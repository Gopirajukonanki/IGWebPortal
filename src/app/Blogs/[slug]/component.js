"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import Header_new from "@/app/components/header_new";
import Footer from "@/app/components/footer";
import {
  FacebookIcon,
  FacebookShareButton,
  TwitterShareButton,
  WhatsappIcon,
  WhatsappShareButton,
  // XIcon,
  LinkedinShareButton,
  LinkedinIcon,
} from "react-share";
import { FaFacebook,FaWhatsapp,FaLinkedin } from "react-icons/fa";
import { RiTwitterXLine } from "react-icons/ri";

export default function Blogsdetail(props) {
  const apiRoute = process.env.API_ROUTE; // base URL
  const [blogdetail, setBlogdetail] = useState(); // blog detail variable
  const [blogdetails, setBlogdetails] = useState();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const userId = "IGM_USER"; // user ID
  const slug = props.params.slug; // BLOG ID
  const blogUrl = typeof window !== "undefined" ? window.location.href : ""; // current page URL

  useEffect(() => {
    const fetchBlogDetail = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await axios.post(
          `${apiRoute}/detailwebblog`,
          {
            userId: userId,
            slug: slug,
          },
          {
            headers: { "Content-Type": "application/json" },
          }
        );

        if (!response.data || !response.data.Data) {
          throw new Error('Blog not found');
        }

        setBlogdetail(response.data.Data);
        const sanitizedContent = response.data.Data.webBlog_detail;
        setBlogdetails(sanitizedContent);
      } catch (err) {
        console.error('Error fetching blog detail:', err);
        setError(err.response?.status === 404 ? 'Blog not found' : 'Failed to load blog');
      } finally {
        setLoading(false);
      }
    };

    fetchBlogDetail();
  }, [slug, apiRoute]);

  // Show loading state
  if (loading) {
    return (
      <>
        <div
          style={{
            position: "sticky",
            top: "0",
            zIndex: 1000,
            backgroundColor: "#fff",
          }}
        >
          <Header_new />
        </div>
        <div className="desktop-div">
          <section className="project-detail-sec home-sec1">
            <div className="container">
              <div className="text-center" style={{ padding: "100px 0" }}>
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p style={{ marginTop: "20px", fontSize: "1.1rem", color: "#666" }}>
                  Loading blog content...
                </p>
              </div>
            </div>
          </section>
          <Footer />
        </div>
      </>
    );
  }

  // Show error state
  if (error) {
    return (
      <>
        <div
          style={{
            position: "sticky",
            top: "0",
            zIndex: 1000,
            backgroundColor: "#fff",
          }}
        >
          <Header_new />
        </div>
        <div className="desktop-div">
          <section className="project-detail-sec home-sec1">
            <div className="container">
              <div className="text-center" style={{ padding: "100px 0" }}>
                <div style={{ fontSize: "4rem", marginBottom: "20px" }}>
                  {error === 'Blog not found' ? '📄' : '⚠️'}
                </div>
                <h1 style={{ fontSize: "2rem", marginBottom: "20px", color: "#dc3545" }}>
                  {error === 'Blog not found' ? 'Blog Not Found' : 'Error Loading Blog'}
                </h1>
                <p style={{ fontSize: "1.1rem", marginBottom: "30px", color: "#666" }}>
                  {error === 'Blog not found' 
                    ? 'The blog you are looking for does not exist or has been removed.'
                    : 'We encountered an error while loading this blog. Please try again later.'
                  }
                </p>
                <div className="d-flex justify-content-center gap-3">
                  <Link 
                    href="/Blogs" 
                    className="btn btn-primary"
                    style={{ backgroundColor: "#2c5530", borderColor: "#2c5530" }}
                  >
                    Browse All Blogs
                  </Link>
                  <button 
                    onClick={() => window.location.reload()} 
                    className="btn btn-outline-primary"
                    style={{ borderColor: "#2c5530", color: "#2c5530" }}
                  >
                    Try Again
                  </button>
                </div>
              </div>
            </div>
          </section>
          <Footer />
        </div>
      </>
    );
  }

  return (
    <>
      <div
        style={{
          position: "sticky",
          top: "0",
          zIndex: 1000,
          backgroundColor: "#fff",
        }}
      >
        <Header_new />
      </div>
      <div className="desktop-div">
        <section className="project-detail-sec home-sec1">
          <div className="container">
            <div className="project-sec-cover">
              <div className="row">
                <div className="col-md-12">
                  <div className="blog-detail-date">
                    {`${new Date(blogdetail?.createdAt).getDate()}/${
                      new Date(blogdetail?.createdAt).getMonth() + 1
                    }/${new Date(blogdetail?.createdAt).getFullYear()}`}{" "}
                    |{" "}
                    <Link
                      href={`/Blogs/${slug}/${blogdetail?.catId}`}
                      style={{ color: "#3eb0ef" }}
                    >
                      {blogdetail?.catName}
                    </Link>
                  </div>
                  <div
                    className="project-head"
                    data-aos="fade-down"
                    data-aos-easing="ease-in-sine"
                    data-aos-duration="1500"
                    data-aos-offset="100"
                  >
                    {blogdetail?.webBlog_title}
                  </div>
                </div>
                <div className="col-md-1"></div>
                <div className="col-md-10">
                  <div className="home-banner-box">
                    <Image
                      src={blogdetail?.webBlog_image}
                      style={{ width: "100%" }}
                      alt="Blog detail"
                      fill
                    />
                  </div>
                </div>
              </div>
              <div className="row" style={{marginTop:"30px"}}>
                <div className="col-md-12">
                  <div >
                    <div className=" content-container" dangerouslySetInnerHTML={{ __html: blogdetails }} />
                  </div>
                </div>
              </div>
              <div className="row mt-4" style={{display:"flex", justifyContent:"center", alignItems:"center"}}>
                <div className=" text-center">
                  <h5 style={{textAlign:"center", fontSize:"18px", fontWeight:"bold"}}>Share this blog:</h5>
                  <div
                    className="d-flex justify-content-center"
                    // Inline style for gap
                  >
                    <FacebookShareButton
                      style={{ marginRight: "7px" }}
                      url={blogUrl}
                      title={blogdetail?.webBlog_title}
                      quote={blogdetail?.webBlog_detail}
                    >
                      <FaFacebook style={{fontSize:"52px",color:"blue"}} round />
                    </FacebookShareButton>
                    
                    <WhatsappShareButton
                      style={{ marginRight: "7px" }}
                      url={blogUrl}
                      title={blogdetail?.webBlog_title}
                      quote={blogdetail?.webBlog_detail}
                    >
                      <FaWhatsapp style={{fontSize:"55px",color:"#25d366"}} round />
                    </WhatsappShareButton>
                    <TwitterShareButton
                      style={{ marginRight: "5px" }}
                      url={blogUrl}
                      title={blogdetail?.webBlog_title}
                      quote={blogdetail?.webBlog_detail}
                      className="Demo__some-network__share-button"
                    >
                      <RiTwitterXLine style={{fontSize:"50px"}} round />
                    </TwitterShareButton>
                    <LinkedinShareButton
                      style={{ marginRight: "5px" }}
                      url={blogUrl}
                      title={blogdetail?.webBlog_title}
                      quote={blogdetail?.webBlog_detail}
                    >
                      <FaLinkedin style={{fontSize:"49px",color:"#0077B5"}} round />
                    </LinkedinShareButton>
                    
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <Footer />
      </div>
    </>
  );
}
