/* eslint-disable react/no-unescaped-entities */
"use client";
import { useEffect, useState } from "react";
import "aos/dist/aos.css";
import Footer from "@/app/components/footer"; //Footer component
import Image from "next/image";
import Link from "next/link";
import EcoWarrior from "@/app/components/slider-eco-warriors"; //eco-warrior slider component
import Header_new from "@/app/components/header_new"; //Header component
import Script from "next/script";
import Impact from "@/app/walk-for-nature/impact"; //walk for nature impact component
import ImpactWater from "@/app/walk-for-water/impact"; //walk for water impact component
import ImpactGic from "@/app/green-india-challenge/impact"; // green india challenge impact
import axios from "axios";
import AOS from "aos"; //aos animation
import SimpleBannerSlider from "./SimpleBannerSlider";
import AllProjectmap from "./allProjectMapList";

export default function Home({ children }) {
  const apiRoute = process.env.API_ROUTE; //api base url
  const userId = process.env.CLIENT_ID; //user ID
  const [data, setData] = useState();
  const [userLocalId, setUserLocalId] = useState();
  const [toggleImpact, setToggleImpact] = useState({
    nature: false,
    water: true,
    gic: false,
  });
  const [projectlist, setProjectlist] = useState([]);
  const [bannerImages, setBannerImages] = useState({
    desktop: "",
    mobile: "",
  });

  // Fetch meta data for banner images
  useEffect(() => {
    const fetchMeta = () => {
      let data = JSON.stringify({ type: "homePage" });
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
        .catch((error) => {
          console.error("Error fetching meta:", error);
        });
    };

    fetchMeta();
  }, [apiRoute]);

  // Get user local ID from localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedValue = window.localStorage.getItem("webloginData");
      try {
        const parsedValue = storedValue ? JSON.parse(storedValue) : [];
        setUserLocalId(parsedValue ? parsedValue : []); // Ensure it's an array
      } catch (error) {
        console.error("Error parsing webloginData:", error);
        setUserLocalId([]); // Fallback to an empty array if parsing fails
      }
    }
  }, []);

  //change Impact value function
  const changeImpact = (value) => {
    if (value === "nature") {
      setToggleImpact({
        ...toggleImpact,
        nature: true,
        water: false,
        gic: false,
      });
    } else if (value === "water") {
      setToggleImpact({
        ...toggleImpact,
        nature: false,
        water: true,
        gic: false,
      });
    } else if (value === "gic") {
      setToggleImpact({
        ...toggleImpact,
        nature: false,
        water: false,
        gic: true,
      });
    }
  };

  // Initialize AOS animations
  useEffect(() => {
    const initAOS = () => {
      AOS.init({
        duration: 1000,
        once: true,
        offset: 100,
      });
    };

    // Run after first render
    initAOS();

    // Refresh when data changes or on route change
    const timer = setTimeout(() => {
      AOS.refresh();
    }, 500);

    return () => clearTimeout(timer);
  }, [data, bannerImages, projectlist]);

  // Fetch banner and project details
  useEffect(() => {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    //dynamic banner function called
    function getBannerDetail() {
      // Prepare the payload for the request
      const raw = JSON.stringify({
        userId: userLocalId?.userId || "IGM_USER", // Use logical OR for fallback
      });

      // Define the request options
      const requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: raw,
        redirect: "follow",
      };

      // Make the API call
      fetch(`${apiRoute}/webbannerdetail`, requestOptions)
        .then((response) => {
          // Check if the response is successful
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          return response.json(); // Parse JSON if the response is okay
        })
        .then((result) => {
          setData(result.Data);
          if (result?.Data?.profileImage) {
            localStorage.setItem("profileImage", result?.Data?.profileImage);
          }
        })
        .catch((error) => {
          // Log any errors for debugging
          console.error("Error fetching banner details:", error);
        });
    }

    //project listing function called
    function getProjectDetail() {
      axios
        .post(`${apiRoute}/allProListMap`, {
          headers: { "Content-Type": "application/json" },
        })
        .then(function (response) {
          setProjectlist(response.data.Data);
        })
        .catch((error) => {
          console.error("Error fetching project details:", error);
        });
    }

    if (userId && userLocalId) {
      getBannerDetail(); //getting dynamic banner in home page
      getProjectDetail(); //getting all list of project and passing them as props in map component
    }
  }, [apiRoute, userId, userLocalId]);

  return (
    <>
      <style jsx global>{`
        /* Ensure elements without AOS attributes are always visible */
        .home-sec2:not([data-aos]),
        .what-we-do-box:not([data-aos]),
        .walk-for-water-icon:not([data-aos]) {
          opacity: 1 !important;
          visibility: visible !important;
          display: block !important;
        }
        
        /* Ensure AOS elements are properly initialized */
        [data-aos] {
          opacity: 0;
          transition-property: opacity, transform;
        }
        
        [data-aos].aos-animate {
          opacity: 1;
        }
      `}</style>
      <div id="handler-first"></div>

      <div
        style={{
          position: "sticky",
          top: "0",
          zIndex: 1000,
          backgroundColor: "#fff",
        }}
      >
        <Header_new />
        <Script src={`/js/animate.js`} strategy="afterInteractive" />
      </div>

      {(bannerImages?.desktop || bannerImages?.mobile) && (
        <section className="new-sec1">
          <div className="new-sec1-shadow"></div>
          <div className="new-sec1-img">
            {bannerImages?.desktop ? (
              <Image
                src={bannerImages?.desktop}
                alt="igniting minds banner"
                fill
                className="for-desktop"
              />
            ) : (
              ""
            )}
            {bannerImages?.mobile ? (
              <Image
                src={bannerImages?.mobile}
                alt="igniting minds banner"
                fill
                className="for-mobile"
              />
            ) : (
              ""
            )}
          </div>
          {/*<SimpleBannerSlider userId={userLocalId?.userId} />*/}
          <div className="new-sec1-txt">
            <div className="new-sec1-head">{data?.title}</div>

            <div className="new-sec1-btn">
              {data ? (
                <Link href={data ? data.url : "/"} className="new-btn hover-lift">
                  Plant Now
                </Link>
              ) : (
                ""
              )}
            </div>
          </div>
        </section>
      )}

      <section className="new-sec2">
        <div className="container">
          <div className="col-md-12">
            <h2 className="sec-head">Our Initiatives</h2>
          </div>
          <div className="row">
            <div className="col-md-4">
              <div className="new-sec2-box">
                <div className="new-sec2-img">
                  <Image
                    src="/images/700x700px.png"
                    fill
                    alt="walk for water"
                    className="for-desktop"
                  />
                  <Image
                    src="/images/700x700px.png"
                    fill
                    alt="walk for water"
                    className="for-mobile"
                  />
                </div>
                <div className="new-sec2-txt">
                  <div className="new-sec2-txt-head">Walk for Water</div>
                  <div className="new-sec2-txt-para">
                    Walk For Water unites communities nationwide, promoting
                    responsible water stewardship and fostering a shared sense
                    of global accountability.
                  </div>
                  <Link href="/walk-for-water" className="new-btn hover-lift">
                    Learn More
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="new-sec2-box">
                <div className="new-sec2-img">
                  <Image
                    src="/images/home-sec5.png"
                    fill
                    alt="green india challenge"
                    className="for-desktop"
                  />
                  <Image
                    src="/images/home-sec5.png"
                    fill
                    alt="green india challenge"
                    className="for-mobile"
                  />
                </div>
                <div className="new-sec2-txt">
                  <div className="new-sec2-txt-head">Green India Challenge</div>
                  <div className="new-sec2-txt-para">
                    The "Green India Challenge" aims to enhance India's green
                    cover, with 194M+ trees planted so far, supported by eminent
                    personalities nationwide.
                  </div>
                  <Link href="/green-india-challenge" className="new-btn hover-lift">
                    Learn More
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="new-sec2-box">
                <div className="new-sec2-img">
                  <Image
                    src="/images/home-sec4.png"
                    fill
                    alt="walk for nature"
                    className="for-desktop"
                  />
                  <Image
                    src="/images/home-sec4.png"
                    fill
                    alt="walk for nature"
                    className="for-mobile"
                  />
                </div>
                <div className="new-sec2-txt">
                  <div className="new-sec2-txt-head">Walk for Nature</div>
                  <div className="new-sec2-txt-para">
                    Join Walk for Nature and step into a greener future. Earn
                    eco-coins for every step, track progress in our app, and
                    achieve health and planet goals.
                  </div>
                  <Link href="/walk-for-nature" className="new-btn hover-lift">
                    Learn More
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="home-sec2">
        <div className="container">
          <div className="home-sec2-box" style={{ backgroundColor: "#fff" }}>
            <div className="row">
              <div className="col-md-12">
                <h2 className="sec-head">Who We Are</h2>
              </div>
              <div className="col-md-5 for-mobile">
                <div className="home-sec2-img">
                  <Image
                    src="/images/home-sec2-img.jpg"
                    fill={true}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    alt="mission"
                  />
                </div>
              </div>
              <div className="col-md-7">
                <div className="home-sec2-txt">
                  <p>
                    Founded with Dr. APJ Abdul Kalam's visionary ethos,
                    "Igniting Minds Organization" champions ecological
                    conservation. Guided by the principle "Water is Religion,
                    Nature is God, and Planting Trees is Our Prayer," we blend
                    technology with tradition to restore the planet.
                  </p>
                  <p>
                    Endorsed by President Smt. Draupadi Murmu Ji and Prime
                    Minister Shri Narendra Modi Ji, our initiatives have made a
                    significant impact on India's environmental efforts, with
                    over 15,000 rainwater harvesting structures and 194 Million
                    Plus trees planted as of December 31, 2024.
                  </p>
                  <Link
                    href="/Our-story"
                    className="btn-circle hover-lift"
                    style={{ display: "inline-block", marginTop: "25px" }}
                  >
                    Learn More
                  </Link>
                </div>
              </div>
              <div className="col-md-5 for-desktop">
                <div className="home-sec2-img">
                  <Image
                    src="/images/home-sec2-img.jpg"
                    fill={true}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    alt="mission"
                  />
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
              <h2 className="sec-head">What We Do</h2>
            </div>
            <div className="col-md-3 col-xs-6">
              <div
                className="volunteer-sec2-box hover-lift animate-fade-in"
                data-aos="fade-right"
                data-aos-easing="ease-in-sine"
                data-aos-duration="500"
                data-aos-offset="100"
                data-aos-delay="0"
              >
                <div className="volunteer-sec-boximg">
                  <Image
                    src="/images/environmental-stewardship.png"
                    alt="what we do"
                    fill
                  />
                </div>
                <div className="volunteer-sec-boxhead">
                  Environmental <br style={{ display: "block" }} />
                  Stewardship
                </div>
              </div>
            </div>
            <div className="col-md-3 col-xs-6">
              <div
                className="volunteer-sec2-box hover-lift animate-fade-in"
                data-aos="fade-right"
                data-aos-easing="ease-in-sine"
                data-aos-duration="500"
                data-aos-offset="100"
                data-aos-delay="500"
              >
                <div className="volunteer-sec-boximg">
                  <Image
                    src="/images/educational-empowerment.png"
                    alt="what we do"
                    fill
                  />
                </div>
                <div className="volunteer-sec-boxhead">
                  Educational <br style={{ display: "block" }} />
                  Empowerment
                </div>
              </div>
            </div>
            <div className="col-md-3 col-xs-6">
              <div
                className="volunteer-sec2-box hover-lift animate-fade-in"
                data-aos="fade-right"
                data-aos-easing="ease-in-sine"
                data-aos-duration="500"
                data-aos-offset="100"
                data-aos-delay="1000"
              >
                <div className="volunteer-sec-boximg">
                  <Image src="/images/tree-care.png" alt="what we do" fill />
                </div>
                <div className="volunteer-sec-boxhead">
                  Nurtured & Geo <br style={{ display: "block" }} />
                  tagged trees
                </div>
              </div>
            </div>
            <div className="col-md-3 col-xs-6">
              <div
                className="volunteer-sec2-box hover-lift animate-fade-in"
                data-aos="fade-right"
                data-aos-easing="ease-in-sine"
                data-aos-duration="500"
                data-aos-offset="100"
                data-aos-delay="1500"
              >
                <div className="volunteer-sec-boximg">
                  <Image
                    src="/images/community-enagement.png"
                    alt="what we do"
                    fill
                  />
                </div>
                <div className="volunteer-sec-boxhead">
                  Community <br style={{ display: "block" }} />
                  Engagement
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="our-app">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="our-app-head sec-head">Our App</div>
            </div>

            <div className="col-md-6">
              <div className="our-app-cover left">
                <div className="our-app-txt">
                  <div className="our-app-txt-box arrow-one">
                    <div className="our-app-txt-boxhead">Walk for Water</div>
                    <div className="our-app-txt-boxtxt">
                      Join the blue revolution. Conserve water through lifestyle
                      changes and rainwater harvesting. Take the pledge, get
                      certified, and make a difference today!
                    </div>
                  </div>

                  <div className="our-app-txt-box arrow-two">
                    <div className="our-app-txt-boxhead">
                      Green India Challenge
                    </div>
                    <div className="our-app-txt-boxtxt">
                      Join the Green India Challenge and contribute to planting
                      1 Billion trees and increasing green cover across India.
                      Plant a tree and join the change!
                    </div>
                  </div>
                </div>
                <div className="our-app-img">
                  <Image
                    src="/images/im_image mobile.png"
                    fill
                    alt="what we do"
                  />
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="our-app-cover right">
                <div className="our-app-img">
                  <Image src="/images/mobile2.png" fill alt="what we do" />
                </div>
                <div className="our-app-txt">
                  <div className="our-app-txt-box arrow-three">
                    <div className="our-app-txt-boxhead">Walk for Nature</div>
                    <div className="our-app-txt-boxtxt">
                      Track your daily steps and win tree saplings for you or
                      your family on your completing step goals. Good Health
                      Good Nature!
                    </div>
                  </div>

                  <div className="our-app-txt-box arrow-four">
                    <div className="our-app-txt-boxhead">Impact Calculator</div>
                    <div className="our-app-txt-boxtxt">
                      Know environmental impact of all your activity like carbon
                      footprint, water footprint, land saved & plastic footprint
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="desktop-div">
        <section className="new-middle-img">
          <div className="container" style={{ position: "relative" }}>
            <div className="new-middle-img-img home-page-bg"></div>
            <div className="new-middle-cover">
              <div className="row">
                <div className="col-md-12">
                  <div
                    className="sec-head"
                    style={{ color: "#009933" }}
                  >
                    Our Impact
                  </div>
                </div>
                <div className="col-md-12">
                  <div className="home-impact-tabs">
                    <div
                      className={
                        toggleImpact.water
                          ? "home-impact-tab active"
                          : "home-impact-tab"
                      }
                      onClick={() => changeImpact("water")}
                    >
                      Walk for Water
                    </div>
                    <div
                      className={
                        toggleImpact.gic
                          ? "home-impact-tab active"
                          : "home-impact-tab"
                      }
                      onClick={() => changeImpact("gic")}
                    >
                      Green India Challenge
                    </div>
                    <div
                      className={
                        toggleImpact.nature
                          ? "home-impact-tab active"
                          : "home-impact-tab"
                      }
                      onClick={() => changeImpact("nature")}
                    >
                      Walk for Nature
                    </div>
                  </div>
                </div>

                <div className="col-md-12">
                  {toggleImpact.nature ? <Impact color="#009933" /> : ""}

                  {toggleImpact.water ? (
                    <ImpactWater color="#0f86c8" margin="50px" />
                  ) : (
                    ""
                  )}

                  {toggleImpact.gic ? <ImpactGic color="#009933" /> : ""}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section style={{ marginBottom: "50px" }}>
          <div className="container">
            <div className="row">
              <div className="col-md-12">
                <div className="other-page-head">
                  <h1 className="sec-head">Our Projects</h1>
                </div>
              </div>
              <div className="col-md-12">
                {projectlist.length > 0 ? (
                  <AllProjectmap treeLoc={projectlist} />
                ) : (
                  ""
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="home-sec8">
          <div className="container">
            <div className="home-sec8-box">
              <div className="row">
                <div className="col-md-12">
                  <div>
                    <h2 className="sec-head">Our Peripherals</h2>
                  </div>
                </div>
                <div className="col-md-12">
                  <div className="home-sec8-box-list">
                    <EcoWarrior />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {children}
      <Footer />
    </>
  );
}