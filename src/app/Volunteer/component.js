"use client";

import Footer from "@/app/components/footer"; //footer component imported here
import Image from "next/image";

import Header_new from "@/app/components/header_new"; //header component imported
import Volunteerform from "@/app/components/volunteer"; //volunteer form component imported
import axios from "axios";
import { useEffect, useState } from "react";

export default function Volunteer() {
  const apiRoute = process.env.API_ROUTE; //api base url
  const [bannerImages, setBannerImages] = useState({
    desktop: "",
    mobile: "",
  });
  useEffect(() => {
    const fetchMeta = () => {
      let data = JSON.stringify({ type: "volunteer" });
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
        {/* header */}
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
                    <h1 className="sec-head">
                      Volunteer with Us
                    </h1>
                  </div>
                </div>
                <div className=" col-lg-1"></div>
                <div className="col-md-12 col-lg-12">
                  <div className="home-sec2-txt green-challenge-sec_2 hara-padding">
                    <p>
                      As members of society, it is imperative for every
                      individual to be cognizant of their responsibility to give
                      back. Each person possesses the power to effect change
                      when directed towards a noble cause. Igniting Minds
                      empowers individuals to channel their potential towards
                      tree donation and planting initiatives. Anyone who aspires
                      to make a difference can join us. You can either donate a
                      tree or contribute your efforts by volunteering with us.
                    </p>
                    <p>
                      Since our inception, tens of thousands of volunteers have
                      joined our mission and have significantly contributed to
                      afforestation efforts. Our volunteers share a common
                      aspiration to make the Earth a greener place. Those who
                      have volunteered with us have collectively planted
                      thousands of trees. However, we are committed to expanding
                      our impact further. With the unwavering support of
                      individuals across the nation, we are continually growing
                      and scaling up our activities.
                    </p>
                    <p>
                      It is our endeavor to plant 1 billion trees across the
                      country. Together, let us work towards a greener, more
                      sustainable future. Join Igniting Minds today and be a
                      part of the movement to create positive environmental
                      change.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="volunteer-sec2">
          <div className="container">
            <div className="col-md-12">
              <div className="new-sec2-head sec-head">Become a Volunteer</div>
            </div>
            <div className=" row">
              <div className="col-md-4">
                <div className="new-sec2-box">
                  <div className="new-sec2-img">
                    <Image src="/images/volunteer-1.png" fill alt="" />
                  </div>
                  <div className="new-sec2-txt">
                    <div
                      className="new-sec2-txt-head"
                      style={{ textAlign: "center" }}
                    >
                      Explore Volunteering Opportunities
                    </div>
                    <div className="new-sec2-txt-para">
                      Getting involved can be as personal as becoming part of
                      our mission to nurture a greener planet. Many volunteers
                      passionately participate in activities focused on planting
                      and caring for trees to personally contribute to our cause
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="new-sec2-box">
                  <div className="new-sec2-img">
                    <Image src="/images/volunteer-2.png" fill alt="" />
                  </div>
                  <div className="new-sec2-txt">
                    <div
                      className="new-sec2-txt-head"
                      style={{ textAlign: "center" }}
                    >
                      Register with us
                    </div>
                    <div className="new-sec2-txt-para">
                      Ready to join us? Simply sign up on our website or give us
                      a call using the number provided. Our dedicated team will
                      furnish you with all the necessary details, address any
                      queries you may have, and assist you through the next
                      steps.
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="new-sec2-box">
                  <div className="new-sec2-img">
                    <Image src="/images/volunteer-3.jpg" fill alt="" />
                  </div>
                  <div className="new-sec2-txt">
                    <div
                      className="new-sec2-txt-head"
                      style={{ textAlign: "center" }}
                    >
                      Join Us
                    </div>
                    <div className="new-sec2-txt-para">
                      Every week, our dedicated volunteers gather with a
                      singular mission: to plant and care for trees. Currently,
                      we&#39;re running active projects across India. Join us at
                      our next gathering and become part of our green
                      initiative!
                    </div>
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
                    <h2 className="sec-head" style={{ textTransform: "unset" }}>
                      Join the Cause!
                    </h2>
                  </div>
                </div>
                <div className=" col-lg-1"></div>
                <div className="col-md-12 col-lg-12">
                  <div className="home-sec2-txt green-challenge-sec_2 hara-padding">
                    <p>
                      Shortly after the end of the last great ice age – 10,000
                      years ago – 57% of the world&#39;s habitable land was
                      covered by forest. In the millennia since then, a growing
                      demand for agricultural land means we&#39;ve lost
                      one-third of global forests – an area twice the size of
                      the United States. Half of this loss occurred in the last
                      century alone. But it&#39;s possible to end our long
                      history of deforestation: increased crop yields, improved
                      livestock productivity, and technological innovations that
                      allow us to shift away from land-intensive food products
                      give us the opportunity to bring deforestation to an end
                      and restore some of the forests we have lost. You can make
                      a difference by volunteering with us in tree planting and
                      maintenance activities across India, contributing your
                      time and efforts to preserve our planet&#39;s green
                      heritage.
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
              <div className="col-md-12">
                <div className="sec-head">
                  Ready to Make a Difference? Here&#39;s How
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-md-4" >
                <div className="volunteer-sec2-box" style={{height:"350px"}}>
                  <div className="volunteer-sec-boximg">
                    <Image src="/images/volunteer-4.png" alt="icon" fill />
                  </div>
                  <div className="volunteer-sec-boxhead">Volunteer with us</div>
                  <div className="volunteer-sec-boxtxt">
                    Feel free to join our tree planting efforts in person!
                    Simply reach out via the contact number listed on our
                    website, and we&#39;ll keep you updated on upcoming
                    plantation events in your locality.
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="volunteer-sec2-box" style={{height:"350px"}}>
                  <div className="volunteer-sec-boximg">
                    <Image src="/images/volunteer-5.png" alt="icon" fill />
                  </div>
                  <div className="volunteer-sec-boxhead">Donate a Tree</div>
                  <div className="volunteer-sec-boxtxt">
                    Contribute to tree planting by gifting or buying a tree on
                    our app. Our gardener will nurture your tree for 1000 days.
                    Track its growth with geotagging and receive photos every
                    100 days.
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="volunteer-sec2-box" style={{height:"350px"}}>
                  <div className="volunteer-sec-boximg">
                    <Image src="/images/volunteer-6.png" alt="icon" fill />
                  </div>
                  <div className="volunteer-sec-boxhead">
                    Support the Green India Cause
                  </div>
                  <div className="volunteer-sec-boxtxt">
                    You have the option to make direct donations towards our
                    cause, which will support tree plantation and related
                    activities. If you&#39;re unable to volunteer in person,
                    this is an excellent alternative to contribute.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="what-we-do">
          <div className="container">
            <div className="row">
              <div className="col-md-12">
                <div className="what-we-do-head sec-head">
                  Benefits of Volunteering with us
                </div>
              </div>
              <div className="col-md-12">
                <div className="what-we-do-cover" style={{}}>
                  <div
                    className="what-we-do-box"
                    data-aos="fade-right"
                    data-aos-easing="ease-in-sine"
                    data-aos-duration="500"
                    data-aos-offset="100"
                    data-aos-delay="500"
                  >
                    <div className="what-we-do-img">
                      <Image
                        src="/images/volunteer-7.png"
                        alt="what we do"
                        fill
                      />
                    </div>
                    <div className="what-we-do-txt">
                      Meaningful <br /> Impact
                    </div>
                  </div>
                  <div
                    className="what-we-do-box"
                    data-aos="fade-right"
                    data-aos-easing="ease-in-sine"
                    data-aos-duration="500"
                    data-aos-offset="100"
                    data-aos-delay="1000"
                  >
                    <div className="what-we-do-img">
                      <Image
                        src="/images/community-enagement.png"
                        alt="what we do"
                        fill
                      />
                    </div>
                    <div className="what-we-do-txt">
                      Community <br /> Engagement
                    </div>
                  </div>
                  <div
                    className="what-we-do-box"
                    data-aos="fade-right"
                    data-aos-easing="ease-in-sine"
                    data-aos-duration="500"
                    data-aos-offset="100"
                    data-aos-delay="1500"
                  >
                    <div className="what-we-do-img">
                      <Image
                        src="/images/volunteer-8.png"
                        alt="what we do"
                        fill
                      />
                    </div>
                    <div className="what-we-do-txt">
                      Skill <br /> Development{" "}
                    </div>
                  </div>
                  <div
                    className="what-we-do-box"
                    data-aos="fade-right"
                    data-aos-easing="ease-in-sine"
                    data-aos-duration="500"
                    data-aos-offset="100"
                    data-aos-delay="2000"
                  >
                    <div className="what-we-do-img">
                      <Image
                        src="/images/volunteer-9.png"
                        alt="what we do"
                        fill
                      />
                    </div>
                    <div className="what-we-do-txt">
                      Personal <br /> Fulfillment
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
                {/* volunteer component */}
                <Volunteerform />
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
