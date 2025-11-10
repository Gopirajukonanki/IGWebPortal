/* eslint-disable react/no-unescaped-entities */
"use client";

import { useEffect } from "react";
import Footer from "@/app/components/footer"; //footer component imported
import Image from "next/image";
import Header_new from "@/app/components/header_new"; //header component imported
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ThankyouSubscribe() {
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
                    <h1 className=" sec-head">Thank You for Subscribing! </h1>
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
                    <h2>Stay Connected</h2>
                    <p>Thank You for Subscribing!</p>
                    <p>
                      Welcome to the Igniting Minds family! We're thrilled to
                      have you join us in our journey toward a greener,
                      healthier, and more sustainable future. As a subscriber,
                      you'll stay updated on our latest initiatives, projects,
                      and events, helping us make a real difference in the
                      world. Together, we'll continue to ignite change, one step
                      at a time.
                    </p>
                    <p>
                      <strong>What to Expect:</strong> You'll receive regular updates about our environmental conservation programs, 
                      success stories from our community, upcoming events, and exclusive opportunities to participate in new initiatives. 
                      Our newsletter also includes practical tips for sustainable living and environmental awareness.
                    </p>
                    <p>
                      <strong>Stay Engaged:</strong> Follow us on social media platforms to connect with our growing community of environmental champions. 
                      Share your own conservation efforts and inspire others to join the movement toward a sustainable future.
                    </p>
                    <p>
                      <strong>Your Impact:</strong> By subscribing, you're not just staying informed – you're becoming part of a global movement 
                      dedicated to environmental conservation and sustainable living. Every subscriber helps us reach more people and create 
                      greater positive change for our planet.
                    </p>
                    <p>Thank you for your support!</p>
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
