/* eslint-disable react/no-unescaped-entities */
import Image from "next/image";
import Footer from "@/app/components/footer"; //footer component
import Challengeform from "@/app/components/challengeForm"; //challenge form component
import Header_new from "@/app/components/header_new"; //header component
import { formatTitle } from "@/app/utils/titleValidator";
export async function generateMetadata(req) {
  try {
    const host = req?.headers?.host || process.env.NEXT_PUBLIC_BASE_URL;
    const pathName = `${host}`;

    return {
      title: formatTitle("Take the Green Challenge | Pledge to Plant a Tree Today"),
      description:
        "Join the movement! Take the pledge to plant a tree and make a difference for a greener future. Be a part of the sustainability challenge and protect our planet today!",
      openGraph: {
        title: formatTitle("Take the Green Challenge | Pledge to Plant a Tree Today"),
        description:
          "Join the movement! Take the pledge to plant a tree and make a difference for a greener future. Be a part of the sustainability challenge and protect our planet today!",
        images: `https://ignitingminds.org/images/Frame.png`, // Dynamically set image here
      },
    };
  } catch (error) {
    const host = process.env.NEXT_PUBLIC_BASE_URL;
    return {
      title: "Error",
      description: "Error",
      openGraph: {
        title: "Error",
        description: "Error",
        url: `${host}/error`,
        images: "https://ignitingminds.org/images/about-1.png", // Fallback image
      },
    };
  }
}

export default function Takethechallenge() {
  return (
    <>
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
      <section className="other-page-banner">
        <Image
          src="/images/other-banner-desktop.png"
          className="for-desktop"
          alt="Privacy policy"
          fill
        />
        <Image
          src="/images/other-banner-mobile.png"
          className="for-mobile"
          alt="Privacy policy"
          fill
        />
      </section>
      <div className="desktop-div">
        <section
          className="project-sec"
          style={{ marginTop: "50px", marginBottom: "50px" }}
        >
          <div className="container">
            <div className="project-sec-cover">
              {/* <Header_black />     */}

              <div className="row">
                <div className="col-md-12">
                  <div className="project-sec-head sec-head">
                    Take the Challenge
                  </div>
                </div>
                <div className="col-md-12">
                  <div className="other-page-box">
                    <p>
                      Thank you, Green Warrior, for advancing our cause with
                      your invaluable contribution! Please complete the form
                      below and share images of your effort. As a token of
                      appreciation, you'll receive a Vanamali Certificate via
                      email, honouring your commitment. Together, let's continue
                      striving for a cleaner, greener, and more vibrant Earth!
                      🌱
                    </p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="challenge-img">
                    <Image
                      src="/images/take challenge.png"
                      style={{ width: "100%" }}
                      alt="take the challenge"
                      fill
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="challenge-form">
                    {/* challenge form */}
                    <Challengeform />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* footer */}
        <Footer />
      </div>
    </>
  );
}
