"use client";

import Footer from "@/app/components/footer"; //footer component imported
import Image from "next/image";
import Header_new from "@/app/components/header_new"; //header component imported
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ThankyouWater() {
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
          <Image
            src="/images/thankyouwater-desktop.png"
            alt="Terms & condition"
            fill
            className="for-desktop"
          />
          <Image
            src="/images/thankyouwater-mobile.png"
            alt="Terms & condition"
            fill
            className="for-mobile"
          />
        </section>

        <section className="home-sec1 green-india-sec2">
          <div className="container">
            <div className="home-sec2-box" style={{ backgroundColor: "#fff" }}>
              {/* <Header_black /> */}

              <div className="row">
                <div className="col-md-12 col-lg-12">
                  <div className="">
                    <h1 className=" sec-head">Thank You for Joining Walk for Water! </h1>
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
                    <h2>Water Conservation Impact</h2>
                    <p>
                      Thank you for submitting the rainwater harvesting form. We
                      appreciate your interest in contributing to sustainable
                      water management practices.
                    </p>
                    <p>
                      Our team will review your submission and reach out to you
                      shortly via phone to discuss the next steps and address
                      any questions you might have.
                    </p>
                    <p>
                      If you have any urgent queries in the meantime, feel free
                      to contact us at{" "}
                      <Link href="tel:9000365000" style={{ color: "blue" }}>
                        9000365000
                      </Link>{" "}
                      or{" "}
                      <Link
                        href="mailto:eic@ignitingminds.in"
                        style={{ color: "blue" }}
                      >
                        eic@ignitingminds.in
                      </Link>
                      .
                    </p>
                    <p>
                      Thank you for taking a step towards conserving water and
                      building a sustainable future.
                    </p>
                    <p>Best regards,</p>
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
