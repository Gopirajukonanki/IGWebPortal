"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import FooterSlider from "@/app/components/footerSlider"; //footer slider component
import FooterSubscribe from "@/app/components/footerSubscribe"; //footer subscriber form component
import Volunteerform from "@/app/components/volunteer"; //volunteer form component

export default function Footer(props) {
  const [showSlider, setShowSlider] = useState();
  useEffect(() => {
    //const showSlider = props.isVisible ? props.isVisible : true;
    setShowSlider(props.isVisible ? props.isVisible : true);
    // console.log(props)
  }, [props.isVisible]);
  return (
    <>
      {showSlider === true ? (
        <section className="pre-footer" >
          <div className="container">
            <div className="pre-footer-box hover-lift">
              <div className="row custom-flex">
                <div className="col-md-4" style={{ paddingRight: "0" }}>
                  <div className="pre-footer-left" >
                    <p>Take a look who has taken the Hara Hai Toh, Bhara Hai</p>
                    <p> #GreenIndiaChallenge</p>
                  </div>
                </div>
                <div className="col-md-8" style={{ paddingLeft: "0" }}>
                  <div className="pre-footer-right" >
                    <FooterSlider />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        ""
      )}

      <section className="pre-footer pre-footer1">
        <div className="container">
          <div className="pre-footer-box">
            <div className="volunteer_text">
              <div className="row">
                <div className="col-md-3">
                  <h3 className="sec-head">
                    Volunteer <br />
                    with Us
                  </h3>
                </div>
                <div className="col-md-9">
                  <p>
                    We call upon those, passionate about saving and enriching
                    mother nature to volunteer with us to take this initiative
                    to every corner of the globe. Just fill the form below with
                    your details and we will get in touch shortly.
                  </p>

                  <div className="footer-slider-txt-btn hover-lift">Join Now</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="main-footer">
        <div className="container">
          <div className="main-footer-box">
            <div className="row">
              <div className="col-md-4">
                <div className="main-footer-logo">
                  <Link href="">
                    <Image
                      src="/images/logo-white.png"
                      fill
                      alt="logo footer"
                    />
                  </Link>
                </div>
                <FooterSubscribe />
              </div>
              <div className="col-md-2 col-sm-3">
                <div className="main-footer-link-box">
                  <ul>
                    <li>
                      <Link href="/Our-story">Our Story</Link>
                    </li>
                    {/* <li><Link href="/projects">Projects</Link></li> */}
                    <li>
                      <Link href="/Patrons">Patrons</Link>
                    </li>
                    <li>
                      <Link href="/Governance">Governance</Link>
                    </li>
                    <li>
                      <Link href="/Blogs">Blogs</Link>
                    </li>
                    <li>
                      <Link href="/Climateclock">Climate Clock</Link>
                    </li>
                    <li>
                      <Link href="/contact-us">Contact Us</Link>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-md-2 col-sm-3">
                <div className="main-footer-link-box">
                  <ul>
                    <li>
                      <Link href="/walk-for-water">Walk for Water</Link>
                    </li>
                    <li>
                      <Link href="/green-india-challenge">
                        Green India Challenge
                      </Link>
                    </li>
                    <li>
                      <Link href="/walk-for-nature">Walk for Nature</Link>
                    </li>
                    <li>
                      <Link href="/ISRProjects">ISR Projects</Link>
                    </li>
                    <li>
                      <Link href="/CSRProjects">CSR Projects</Link>
                    </li>
                    <li>
                      <Link href="/treecare">Tree Care</Link>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-md-3 col-sm-3">
                <div className="main-footer-link-box">
                  <ul>
                    <li>
                      <Link href="/privacy-policy">Privacy Policy</Link>
                    </li>
                    <li>
                      <Link href="/terms-condition">Terms & Conditions</Link>
                    </li>
                    <li>
                      <Link href="/Registration-policy">
                        Registration Policy
                      </Link>
                    </li>
                    <li>
                      <Link href="/Refund-cancellation">
                        Refund & Cancellation Policy
                      </Link>
                    </li>
                    <li>
                      <Link href="/Disclaimer">Disclaimer & References </Link>
                    </li>
                    <li>
                      <Link href="/TrademarkPolicy">Trademark Policy</Link>
                    </li>
                    <li>
                      <Link href="/ShippingPolicy">Shipping Policy</Link>
                    </li>
                    {/* <li>
                      <Link href="/">Sitemap</Link>
                    </li> */}
                  </ul>
                </div>
              </div>

              <div className="col-md-4 col-sm-6" style={{ marginTop: "1px" }}>
                <div
                  className="col-md-12 col-sm-12"
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    marginTop: "20px",
                    marginBottom: "-16px",
                    fontWeight: "bold",
                    marginLeft: "-10px",
                  }}
                >
                  <div
                    style={{
                      color: "white",
                      fontSize: "16px",
                      marginBottom: "8px",
                      textAlign: "center", // Centered text for smaller screens
                    }}
                  >
                    We are available on
                  </div>
                </div>

                <div className="footer-social-media">
                  <ul
                    style={{
                      display: "flex",
                      justifyContent: "center", // Center the social media icons horizontally
                      flexWrap: "wrap", // Allow icons to wrap in smaller screens
                      padding: 0,
                      margin: 0,
                    }}
                  >
                    <li style={{ margin: "10px" }}>
                      <Link
                        href="https://x.com/ignitingmindsin?t=k0phvM3Ahkj8zQW3msn8vA&s=08"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Image
                          src="/images/twitter.png"
                          width={50}
                          height={50}
                          style={{
                            width: "40px",
                            height: "40px",
                            maxWidth: "100%", // Ensure it scales on smaller screens
                          }}
                          alt="twitter"
                        />
                      </Link>
                    </li>
                    <li style={{ margin: "10px" }}>
                      <Link
                        href="https://m.facebook.com/IMOGIC6"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Image
                          src="/images/facebook.png"
                          width={50}
                          height={50}
                          style={{
                            width: "40px",
                            height: "40px",
                            maxWidth: "100%", // Ensure it scales on smaller screens
                          }}
                          alt="facebook"
                        />
                      </Link>
                    </li>
                    <li style={{ margin: "10px" }}>
                      <Link
                        href="https://youtube.com/@IgnitingMindsIn?si=YzEoMSPDqNTU_OPa"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Image
                          src="/images/youtube.png"
                          width={50}
                          height={50}
                          style={{
                            width: "40px",
                            height: "40px",
                            maxWidth: "100%", // Ensure it scales on smaller screens
                          }}
                          alt="youtube"
                        />
                      </Link>
                    </li>
                    <li style={{ margin: "10px" }}>
                      <Link
                        href="https://www.instagram.com/ignitingmindsorg/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Image
                          src="/images/instagram.png"
                          width={50}
                          height={50}
                          style={{
                            width: "40px",
                            height: "40px",
                            maxWidth: "100%", // Ensure it scales on smaller screens
                          }}
                          alt="instagram"
                        />
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="col-md-4 col-sm-6">
                <div
                  className="col-md-12 col-sm-12"
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    marginTop: "20px",
                    marginBottom: "-16px",
                    fontWeight: "bold",
                    // marginLeft:"-16px"
                  }}
                >
                  <div
                    style={{
                      color: "white",
                      fontSize: "16px",
                      marginBottom: "6px",
                    }}
                  >
                    Download Our App Now
                  </div>
                </div>
                <div
                  className="footer-appLink"
                  style={{ display: "inline-block", width: "50%" }}
                >
                  <a
                    href="https://play.google.com/store/apps/details?id=com.ignitingminds"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Image
                      src="/images/android-play.png"
                      fill
                      alt="androind icon"
                    />
                  </a>
                </div>
                <div
                  className="footer-appLink"
                  style={{
                    display: "inline-block",
                    width: "45%",
                    marginLeft: "2%",
                  }}
                >
                  <a
                    href="https://apps.apple.com/in/app/ignitingminds/id6476493245"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Image
                      src="/images/apple-store.png"
                      fill
                      alt="apple icon"
                    />
                  </a>
                </div>
              </div>
              <div
                className="col-md-12 col-sm-12"
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  marginTop: "20px",
                  // height: "100vh", // Ensures the div spans the full viewport height
                  // backgroundColor: "#000", // Optional: Add a background color for better visibility
                }}
              >
                <div style={{ color: "white", fontSize: "16px", textAlign: "center" }}>
                  @2012-2025 Igniting Minds. All rights reserved
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="volunteer-form">
        <div className="volunteer-form-wrap">
          <div className="volunteer-form-close">X</div>
          <div className="volunteer-form-div">
            <Volunteerform />
          </div>
        </div>
      </div>

      <section className="quick-link1">
        <div className="quick-link">
          <ul>
            <li>
              <Link href="/Blogs">
                <Image src="/images/right-menu-1.png" fill alt="menu icon" />
                <p>Blogs</p>
              </Link>
            </li>
            <li>
              <Link href="/images/redirect.html" target="_blank" rel="noopener noreferrer">
                <Image src="/images/right-menu-2.png" fill alt="menu icon" />
                <p>
                  Download <br />
                  the App
                </p>
              </Link>
            </li>
            <li>
              <Link href="/Volunteer">
                <Image src="/images/right-menu-3.png" fill alt="menu icon" />
                <p>
                  Be a <br />
                  Volunteer
                </p>
              </Link>
            </li>
            <li>
              <Link href="/contact-us">
                <Image src="/images/right-menu-4.png" fill alt="menu icon" />
                <p>Contact Us</p>
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
