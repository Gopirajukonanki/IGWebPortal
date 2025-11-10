"use client";
import Footer from "@/app/components/footer"; //footer component imported
import Image from "next/image";
import Header_new from "@/app/components/header_new"; //header component imported
import Corporateform from "@/app/components/corporate"; //corporate form imported
import axios from "axios";
import { useEffect, useState } from "react";

export default function Privacypolicy() {
  const apiRoute = process.env.API_ROUTE; //api base url
  const [bannerImages, setBannerImages] = useState({
    desktop: "",
    mobile: "",
  });
  useEffect(() => {
    const fetchMeta = () => {
      let data = JSON.stringify({ type: "corporate" });
      let config = {
        method: "post",
        maxBodyLength: Infinity,
        url: `${apiRoute}/metaDetail`,
        headers: { "Content-Type": "application/json" },
        data: data,
      };
      axios
        .request(config)
        .then((response) => {
          if (response?.data?.Data) {
            setBannerImages(() => ({
              desktop: response?.data?.Data?.desktopImage,
              mobile: response?.data?.Data?.mobileImage,
            }));
          }
        })
        .catch((error) => {});
    };

    fetchMeta();
  }, [apiRoute]);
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

      <section className="other-page-banner">
        <Image
          src={bannerImages?.desktop}
          className="for-desktop"
          alt="green india challenge"
          fill
        />
        <Image
          src={bannerImages?.mobile}
          className="for-mobile"
          alt="green india challenge"
          fill
        />
      </section>

      <div className="desktop-div">
        <section className="green-india-sec2">
          <div className="container">
            <div
              className="home-sec2-box"
              style={{ backgroundColor: "rgb(255, 255, 255)" }}
            >
              <div className="row">
                <div className="col-md-12 col-lg-12">
                  <div className="">
                    <h2 className="sec-head">
                      Why is Igniting Minds a good fit for your Corporate Social
                      Responsibility project?
                    </h2>
                  </div>
                </div>
                <div className=" col-lg-1"></div>
                <div className="col-md-12 col-lg-12">
                  <div className="home-sec2-txt green-challenge-sec_2 hara-padding">
                    <p>
                      Over the past decade, Igniting Minds has steadfastly
                      pursued tree planting initiatives, ensuring the continuity
                      of our efforts. As a registered section 8 company, our
                      finances undergo annual audits by a Chartered Accountant,
                      available upon request. With the vision of planting 1
                      billion trees across India, we hold all necessary
                      permissions for tree planting activities from relevant
                      government departments, underscoring our commitment to
                      environmental stewardship and sustainable development.{" "}
                    </p>

                    <p>
                      Partnering with Igniting Minds for tree plantation
                      initiatives offers multifaceted benefits for your company.
                      Firstly, it enhances your corporate social responsibility
                      (CSR) profile, demonstrating your commitment to
                      environmental sustainability and community welfare. By
                      aligning with our vision of planting 1 billion trees
                      across India, your company contributes significantly to
                      mitigating climate change and preserving biodiversity,
                      which can bolster your brand reputation and attract
                      socially conscious consumers. Additionally, participating
                      in tree planting activities fosters team bonding among
                      employees, promoting a positive work culture and enhancing
                      employee morale and satisfaction. Furthermore,
                      collaborating with Igniting Minds provides opportunities
                      for meaningful engagement with local communities,
                      strengthening stakeholder relationships and fostering a
                      sense of goodwill. Overall, partnering with Igniting Minds
                      not only fulfills your CSR obligations but also yields
                      tangible benefits for your company&#39;s reputation,
                      employee engagement, and community impact.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="volunteer-sec2">
          <div className="container">
            <div className="row">
              <div className="col-md-4">
                <div className="volunteer-sec2-box" style={{height:"380px"}}>
                  <div className="volunteer-sec-boximg">
                    <Image src="/images/corporate1.webp" alt="icon" fill />
                  </div>
                  <div className="volunteer-sec-boxhead">
                    Longlisting Partnership
                  </div>
                  <div className="volunteer-sec-boxtxt">
                    Igniting Minds is managed by a professional team with
                    extensive experience in environmental initiatives. We have a
                    dedicated team that understands the intricacies of
                    environmental conservation and is committed to achieving our
                    goals.
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="volunteer-sec2-box" style={{height:"380px"}}>
                  <div className="volunteer-sec-boximg">
                    <Image src="/images/corporate2.webp" alt="icon" fill />
                  </div>
                  <div className="volunteer-sec-boxhead">
                    Transparent Collaboration
                  </div>
                  <div className="volunteer-sec-boxtxt">
                    From the moment you engage with us, you&#39;ll find complete
                    transparency in all our operations. Even if you choose not
                    to pursue a project with us, you&#39;re always welcome to
                    stay connected and volunteer with us at any time!
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="volunteer-sec2-box" style={{height:"380px"}}>
                  <div className="volunteer-sec-boximg">
                    <Image src="/images/corporate3.webp" alt="icon" fill />
                  </div>
                  <div className="volunteer-sec-boxhead">
                    Sustainability Focus
                  </div>
                  <div className="volunteer-sec-boxtxt">
                    At Igniting Minds, we strive to foster enduring partnerships
                    with companies based on mutual trust, transparency, and
                    shared values. Our goal is to cultivate sustainable
                    relationships for ongoing collaboration and impactful
                    projects.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="green-india-sec2">
          <div className="container">
            <div
              className="home-sec2-box"
              style={{ backgroundColor: "rgb(255, 255, 255)" }}
            >
              <div className="row">
                <div className="col-md-12 col-lg-12">
                  <div className="">
                    <h2 className="sec-head">
                      Exploring Tree Plantation as an Effective CSR Strategy
                    </h2>
                  </div>
                </div>
                <div className=" col-lg-1"></div>
                <div className="col-md-12 col-lg-12">
                  <div className="home-sec2-txt green-challenge-sec_2 hara-padding">
                    <p>
                      Corporate Social Responsibility (CSR) is an avenue for
                      companies to give back to society, enhancing their
                      reputation by operating in a manner that benefits both
                      society and the environment. CSR serves a dual purpose:
                      giving back to society and creating a positive brand
                      image.
                    </p>

                    <p>
                      Tree plantation symbolizes a commitment to not only giving
                      back to society but also safeguarding the planet for
                      future generations. Engaging in CSR tree plantation
                      projects enhances a company&#39;s reputation and goodwill.
                      It offers a unique opportunity to promote your brand while
                      contributing positively to the environment.
                    </p>
                    <p>
                      Engaging in tree plantation projects with Igniting Minds
                      offers a straightforward and impactful way to fulfill CSR
                      goals. Igniting Minds will guide companies through the
                      tree plantation process, making the journey seamless and
                      rewarding. Partnering with Igniting Minds ensures a
                      meaningful contribution to society while enhancing your
                      brand&#39;s image.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="corporate-new1">
          <div className="container">
            <div className="row">
              <div className="col-md-12">
                <div
                  className="sec-head"
                  style={{ color: "#009933", marginBottom: "-25px" }}
                >
                  How Does CSR Projects Work <br /> With Igniting Minds?
                </div>
                <div className="col-md-12">
                  <div className="corprate-new1-img">
                    <Image src="/images/csr-new1.png" fill alt="CSR" />
                  </div>
                </div>
                <div className="col-md-12">
                  <div className="corporate-new1-box">
                    <div className="row">
                      <div className="col-md-3">
                        <div className="corporate-new1-box1">
                          <div className="corporate-new1-box1-head">
                            Start the Project
                          </div>
                          <div className="corporate-new1-box1-txt">
                            In line with your company&#39;s CSR objectives, you
                            can contribute a specified amount for various green
                            activities.
                          </div>
                        </div>
                      </div>
                      <div className="col-md-3">
                        <div className="corporate-new1-box1">
                          <div className="corporate-new1-box1-head">
                            Plant Trees
                          </div>
                          <div className="corporate-new1-box1-txt">
                            Our job doesn’t end with only planting trees, we are
                            committed to taking care of them until they become
                            self sustainable.
                          </div>
                        </div>
                      </div>
                      <div className="col-md-3">
                        <div className="corporate-new1-box1">
                          <div className="corporate-new1-box1-head">
                            Nurture Trees
                          </div>
                          <div className="corporate-new1-box1-txt">
                            We&#39;re dedicated to nurturing trees beyond
                            planting, ensuring their self-sustainability
                            throughout the year.
                          </div>
                        </div>
                      </div>
                      <div className="col-md-3">
                        <div className="corporate-new1-box1">
                          <div className="corporate-new1-box1-head">
                            Growing Together
                          </div>
                          <div className="corporate-new1-box1-txt">
                            Your CSR contribution toward nature through tree
                            planting inspires change. We will showcase your
                            support to amplifying your positive impact.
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

        <section className="other-page-cover">
          <div className="container">
            <div className="row">
              <div className="col-md-12">
                <div className="sec-head">Join us</div>
              </div>
              <div className="col-md-12">
                {/* corporate form  */}
                <Corporateform />
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}
