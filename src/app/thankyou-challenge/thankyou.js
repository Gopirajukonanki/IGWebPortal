"use client";

import { useEffect } from "react";
import Footer from "@/app/components/footer"; //footer component imported
import Image from "next/image";
import Header_new from "@/app/components/header_new"; //header component imported
import Socials from "@/app/components/socialShare";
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
                  <div className=" ">
                    <h1 className="hara-padding sec-head">Thank You for Joining the Challenge!</h1>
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
                    <h2>Challenge Impact</h2>
                    <p>
                      Thank you for participating in the Green India Challenge
                      initiative! Your efforts in planting and nurturing
                      greenery play a vital role in creating a sustainable and
                      eco-friendly future. We deeply value your commitment to
                      this cause.
                    </p>
                    <p>
                      As a token of our appreciation, we will be emailing you
                      the{" "}
                      <span style={{ fontWeight: "600" }}>
                        {" "}
                        Vanamali Badge of Honor{" "}
                      </span>{" "}
                      E-Certificate shortly. It’s a small recognition of the big
                      impact you’re making for our planet!
                    </p>
                    <p>
                      Keep inspiring others to join this green movement.
                      Together, we can make a difference!
                    </p>
                    <p>
                      Thank you for taking a step towards conserving water and
                      building a sustainable future.
                    </p>
                    <p>Warm regards,</p>
                    <p>Team Igniting Minds</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="">
          <div className="container">
            <div className="share-div">
              <div className="row">
                <div className="col-md-3"></div>
                <div className="col-md-6">
                  <div className="share-img home-green-text">
                    <h3>
                      Post the following in your social media account to help us
                      reach further
                    </h3>
                    <div className="share-img2">
                      I’ve proudly joined the #HaraHaiTohBharaHai
                      #GreenIndiaChallenge! Now, I call on my Green Warriors to
                      plant 3 trees and care for them for 3 years. Pass it along
                      and let’s kick off a #GreenRevolution #GreenResolution!
                    </div>
                    <Socials />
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
