"use client";

import { useEffect } from "react";
import Footer from "@/app/components/footer"; //footer component imported
import Image from "next/image";
import Header_new from "@/app/components/header_new"; //header component imported
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Thankyou() {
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
        {/* header */}
        <Header_new />
      </div>
      <div className="desktop-div">
        <section className="other-page-banner">
          <Image src="/images/thankyou.png" alt="Terms & condition" fill />
        </section>

        <section className="home-sec1 green-india-sec2">
          <div className="container">
            <div className="home-sec2-box" style={{ backgroundColor: "#fff" }}>
              {/* <Header_black /> */}

              <div className="row">
                <div className="col-md-12 col-lg-12">
                  <div className="">
                    <h1 className=" sec-head">Thank You! </h1>
                  </div>
                </div>
                <div className="col-md-12 col-lg-12">
                  <div
                    className="thankyou-text"
                    style={{
                      textAlign: "center",
                      margin: "0 auto", // Center the content horizontally
                      lineHeight: "1.6", // Adjust line height for better readability
                      padding: "20px", // Add some padding around the text
                    }}
                  >
                    <h2>Your Impact</h2>
                    <p>
                      Thank you for submitting the volunteering form for
                      Igniting Minds Organization! We are thrilled about your
                      interest in joining our mission to empower and inspire
                      communities through education and impactful initiatives.
                    </p>
                    <p>
                      Our team will review your application and reach out to you
                      shortly via phone to discuss how you can get started and
                      make a difference.
                    </p>
                    <p>
                      In the meantime, if you’d like to know more about our
                      organization, feel free to visit our (
                      <Link href="/Our-story" style={{color:"blue"}}>About Us</Link>) page.
                    </p>
                    <p>
                      If you have any questions, please don’t hesitate to
                      contact us at{" "}
                      <Link href="mailto:eic@ignitingminds.in" style={{color:"blue"}}>
                        eic@ignitingminds.in
                      </Link>
                    </p>
                    <p>
                      Thank you for your willingness to contribute your time and
                      skills to create a brighter future for all!
                    </p>
                    <p>Warm regards,</p>
                    <p>Team Igniting Minds</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      {/* footer */}
      <Footer />
    </>
  );
}
