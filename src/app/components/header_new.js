"use client";
import { React, useEffect, useState } from "react";
import AOS from "aos";
import Image from "next/image";
import Link from "next/link";
import Sidebar from "@/app/components/sidebar"; //mobile menu sidebar component
// import Script from 'next/script'
import Head from "next/head";
import Allscript from "@/app/components/script"; //javascript file for client component included
import { useSessionStorage } from "@/app/utils/useSessionStorage"; // get user profile through localstorage

import { useRouter } from "next/navigation";

export default function Header_new(props) {
  const router = useRouter();
  const apiRoute = process.env.API_ROUTE2; //api base url
  const [gallery, setGallery] = useState([]); //storing listInitiative response
  var userId = useSessionStorage()?.userId;
  const userName = useSessionStorage()?.name || "User";
  const [profileImage, setProfileImage] = useState("/defaultImages/profileImage/profilePic.png");
  const [activeHeading, setActiveHeading] = useState(null);

  // user logout function
  const Logout = () => {
    localStorage.removeItem("webloginData");
    localStorage.removeItem("profileImage");
    setInterval(() => {
      router.push("/");
      window.location.reload();
    }, 1000);
  };
  useEffect(() => {
    if (userId) {
      if (typeof window !== "undefined") {
        const storedValue = window.localStorage.getItem("profileImage");
        // Ensure the image path starts with a leading slash for Next.js Image component
        const imagePath = storedValue && storedValue !== "undefined"
          ? (storedValue.startsWith('/') ? storedValue : `/${storedValue}`)
          : "/defaultImages/profileImage/profilePic.png";
        setProfileImage(imagePath);
      }
    }
  }, [userId]);
  // open and close submenu of menu in header
  const openSubmenu = (e) => {
    const trigger = e.currentTarget || e.target;
    const submenu = trigger && trigger.nextElementSibling;
    if (!submenu || !submenu.style) return;
    submenu.style.display = submenu.style.display === "block" ? "none" : "block";
  };
  //fetching all the initiative list dynamically to show in header menu
  useEffect(() => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    const raw = JSON.stringify({ userId: "IGM_USER" });

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow",
    };

    fetch(`${apiRoute}/listinitiative`, requestOptions)
      .then((response) => response.json())
      .then((result) => setGallery(result.Data))
      .catch((error) => console.error(error));

    AOS.init();
  }, [userId, apiRoute]);

  const targetDate = new Date("2029-07-21T21:30:00");
  const [timeLeft, setTimeLeft] = useState({});
  const [isVisible, setIsVisible] = useState(true);
  const openMobileMenu = () => {
    if (typeof window !== 'undefined') {
      const el = document.querySelector('.side-header');
      if (el) {
        el.style.right = '0vw';
      }
    }
  };

  useEffect(() => {
    // Check if the clock visibility cookie exists
    const cookie = document.cookie
      .split("; ")
      .find((row) => row.startsWith("clockVisible="));
    if (cookie) {
      const cookieValue = cookie.split("=")[1];
      const expiryTime = new Date(cookieValue);
      if (expiryTime > new Date()) {
        setIsVisible(false); // Hide if cookie is still valid
      }
    }
  }, []);

  const handleClose = () => {
    // Hide the clock and set the cookie with 1 minute expiry
    setIsVisible(false);

    // Set cookie with expiration of 1 minute
    const expiration = new Date();
    expiration.setTime(expiration.getTime() + 10 * 60 * 1000); // 1 minute from now
    document.cookie = `clockVisible=${expiration.toUTCString()}; expires=${expiration.toUTCString()}; path=/`;
  };
  const calculateTimeLeft = () => {
    const now = new Date();
    const totalSeconds = Math.floor((targetDate - now) / 1000);

    const years = Math.floor(totalSeconds / (60 * 60 * 24 * 365));
    const months = Math.floor(
      (totalSeconds % (60 * 60 * 24 * 365)) / (60 * 60 * 24 * 30)
    );
    const days = Math.floor(
      (totalSeconds % (60 * 60 * 24 * 30)) / (60 * 60 * 24)
    );
    const hours = Math.floor((totalSeconds % (60 * 60 * 24)) / (60 * 60));
    const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
    const seconds = totalSeconds % 60;

    return { years, months, days, hours, minutes, seconds };
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(interval); // Cleanup the interval on component unmount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <>
      <Allscript />
      <Head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css"
        />{" "}
      </Head>
      {/* {isVisible && (
        <section className="pre-header">
          <div className="timer-tags">
            <Link href="/Climateclock" style={{ color: "#fff" }}>
              <p style={{ display: "inline-block" }}>
                Time Left To Limit Global Warming to +1.5ºC
              </p>
              <div
                className="timer-div"
                style={{
                  display: "inline-block",
                  paddingTop: 7,
                  paddingBottom: 7,
                }}
              >
                <p style={{ fontWeight: 600, fontSize: 20 }}>
                  {timeLeft.years} years, {timeLeft.months} months,{" "}
                  {timeLeft.days} days, {timeLeft.hours} hours,{" "}
                  {timeLeft.minutes} minutes, {timeLeft.seconds} seconds
                </p>
              </div>
            </Link>
          </div>
          <div
            onClick={() => {setIsVisible(false)
              
            }}
            style={{
              position: "absolute",
              top: "10px",
              right: "10px",
              cursor: "pointer",
              text: "black",
            }}
          >
            <p style={{ color: "white" }}> X </p>
          </div>
        </section>
      )} */}
      {isVisible && (
        <section className="pre-header">
          <div className="timer-tags">
            <Link href="/Climateclock" style={{ color: "#fff" }}>
              <p style={{ display: "inline-block" }}>
                Time Left To Limit Global Warming to +1.5ºC
              </p>
              <div
                className="timer-div"
                style={{
                  display: "inline-block",
                  paddingTop: 7,
                  paddingBottom: 7,
                }}
              >
                <p style={{ fontWeight: 600, fontSize: 20 }}>
                  {timeLeft.years} years, {timeLeft.months} months,{" "}
                  {timeLeft.days} days, {timeLeft.hours} hours,{" "}
                  {timeLeft.minutes} minutes, {timeLeft.seconds} seconds
                </p>
              </div>
            </Link>
          </div>
          <div
            onClick={handleClose}
            style={{
              position: "absolute",
              top: "10px",
              right: "10px",
              cursor: "pointer",
              text: "black",
            }}
          >
            <p style={{ color: "white" }}> X </p>
          </div>
        </section>
      )}
      <section className="header-new">
        <div className="container">
          {/* mobile menu sidebar component included */}
          <div style={{ PaddingTop: "-30px" }}>
            <Sidebar />
          </div>
          <div className="row custom-flex">
            <div className="col-md-3 col-xs-7 col-lg-3">
              <div
                className={props.logo ? "green-hour-logo" : "logo-img-patron"}
              >
                <Link href="/">
                  <Image
                    src={props.logo ? props.logo : "/images/logo-black.png"}
                    fill={true}
                    alt="logo Black"
                  />
                </Link>
              </div>
            </div>

            <div className="col-md-9 col-xs-1 col-lg-9">
              <span className="for-desktop" style={{ height: "100%" }}>
                <div className="header-new-links-box">
                  <li>
                    <span
                      onClick={() => setActiveHeading('about')}
                      style={{ color: activeHeading === 'about' ? '#9fd3b3' : undefined }}
                    >
                      ABOUT US
                    </span>
                    <ul>
                      <span>
                        <li>ABOUT US</li>
                        <li>
                          <Link href="/Our-story">Our Story</Link>
                        </li>
                        <li
                          style={{
                            marginTop: "17px",
                            textTransform: "capitalize",
                          }}
                        >
                          <div
                            onClick={(e) => openSubmenu(e)}
                            style={{
                              cursor: "pointer",
                              fontSize: "16px",
                              fontWeight: "500",
                              display: "flex",
                              alignItems: "center",
                              color: "#333",
                            }}
                          >
                            Our Team{" "}
                            <i
                              className="fa fa-caret-down"
                              style={{ marginLeft: "5px" }}
                            ></i>
                          </div>
                          <ul
                            style={{
                              listStyle: "none",
                              paddingLeft: "20px",
                              // marginTop: "10px",
                            }}
                          >
                            <li
                              style={{
                                display: "flex",
                                alignItems: "center",
                                // marginBottom: "10px",
                              }}
                            >
                              <span
                                style={{
                                  display: "inline-block",
                                  width: "7px",
                                  marginTop: "14px",
                                  height: "7px",
                                  backgroundColor: "black",
                                  borderRadius: "50%",
                                  marginRight: "5px",
                                }}
                              ></span>
                              <Link href="/Patrons">Patrons</Link>
                            </li>
                            <li
                              style={{
                                display: "flex",
                                alignItems: "center",
                                marginBottom: "10px",
                              }}
                            >
                              <span
                                style={{
                                  display: "inline-block",
                                  width: "7px",
                                  marginTop: "14px",
                                  height: "7px",
                                  backgroundColor: "black",
                                  borderRadius: "50%",
                                  marginRight: "5px",
                                }}
                              ></span>
                              <Link href="/Governance">Governance</Link>
                            </li>
                          </ul>
                        </li>
                        <li>
                          <Link href="/Partners">Partners</Link>
                        </li>
                        <li
                          style={{
                            marginTop: "17px",
                            textTransform: "capitalize",
                          }}
                        >
                          <div
                            onClick={(e) => openSubmenu(e)}
                            style={{
                              cursor: "pointer",
                              fontSize: "16px",
                              fontWeight: "500",
                              display: "flex",
                              alignItems: "center",
                              color: "#333",
                            }}
                          >
                            Our Projects{" "}
                            <i
                              className="fa fa-caret-down"
                              style={{ marginLeft: "5px" }}
                            ></i>
                          </div>
                          <ul
                            style={{
                              listStyle: "none",
                              paddingLeft: "20px",
                              marginTop: "10px",
                            }}
                          >
                            <li
                              style={{
                                display: "flex",
                                alignItems: "center",
                                marginBottom: "10px",
                              }}
                            >
                              <span
                                style={{
                                  display: "inline-block",
                                  width: "7px",
                                  marginTop: "14px",
                                  height: "7px",
                                  backgroundColor: "black",
                                  borderRadius: "50%",
                                  marginRight: "5px",
                                }}
                              ></span>
                              <Link
                                href="/ISRProjects"
                                style={{
                                  textDecoration: "none",
                                  color: "#333",
                                  fontSize: "16px",
                                  fontWeight: "500",
                                }}
                              >
                                ISR Projects
                              </Link>
                            </li>
                            <li
                              style={{
                                display: "flex",
                                alignItems: "center",
                                marginBottom: "10px",
                              }}
                            >
                              <span
                                style={{
                                  display: "inline-block",
                                  width: "7px",
                                  marginTop: "14px",
                                  height: "7px",
                                  backgroundColor: "black",
                                  borderRadius: "50%",
                                  marginRight: "5px",
                                }}
                              ></span>
                              <Link
                                href="/CSRProjects"
                                style={{
                                  textDecoration: "none",
                                  color: "#333",
                                  fontSize: "16px",
                                  fontWeight: "500",
                                }}
                              >
                                CSR Projects
                              </Link>
                            </li>
                          </ul>
                        </li>
                        <li>
                          <Link href="/Blogs">Blogs</Link>
                        </li>
                      </span>
                      <div className="">
                        <Image
                          src="/images/about-us-menu.png"
                          alt="header"
                          fill
                        />
                      </div>
                    </ul>
                  </li>
                  <li>
                    <span
                      onClick={() => setActiveHeading('initiatives')}
                      style={{ color: activeHeading === 'initiatives' ? '#9fd3b3' : undefined }}
                    >
                      INITIATIVES
                    </span>
                    <ul>
                      <span>
                        <li>INITIATIVES</li>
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
                      </span>
                      <div className="">
                        <Image
                          src="/images/initiative-menu.png"
                          alt="header"
                          fill
                        />
                      </div>
                    </ul>
                  </li>
                  <li>
                    <span
                      onClick={() => setActiveHeading('gallery')}
                      style={{ color: activeHeading === 'gallery' ? '#9fd3b3' : undefined }}
                    >
                      GALLERY
                    </span>
                    <ul>
                      <span>
                        <li>GALLERY</li>

                        {gallery.map((item, i) => {
                          return (
                            <li key={item.initiativeId}>
                              <Link href={`/Gallery/${item.initiativeId}`}>
                                {item.title}
                              </Link>
                            </li>
                          );
                        })}
                      </span>
                      <div className="">
                        <Image
                          src="/images/gallery-menu.png"
                          alt="header"
                          fill
                        />
                      </div>
                    </ul>
                  </li>

                  <li>
                    <span
                      onClick={() => setActiveHeading('contact')}
                      style={{ color: activeHeading === 'contact' ? '#9fd3b3' : undefined }}
                    >
                      CONTACT
                    </span>
                    <ul>
                      <span>
                        <li>CONTACT</li>
                        {/* <li><Link href="/coming-soon">Carbon Calculator</Link></li> */}
                        <li>
                          <Link href="/Volunteer">Volunteer</Link>
                        </li>
                        <li>
                          <Link href="/Corporate">Corporate</Link>
                        </li>
                        <li>
                          <Link href="/Career">Careers</Link>
                        </li>
                        <li>
                          <Link href="/contact-us">Get in Touch</Link>
                        </li>
                      </span>
                      <div className="">
                        <Image
                          src="/images/about-us-menu.png"
                          alt="header"
                          fill
                        />
                      </div>
                    </ul>
                  </li>
                  {userId ? (
                    <li>
                      <Image
                        src={profileImage}
                        alt="user"
                        width={40}
                        height={40}
                        style={{
                          borderRadius: "20px",
                          // border: "2px solid gray",
                          paddingRight: "1px",
                        }}
                      />
                      <span
                        style={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          gap: 2,
                          marginLeft: "1px",
                        }}
                      >
                        <span className="account_username">
                          {userName.split(" ")[0]}
                        </span>
                      </span>
                      <ul>
                        <li>My Account</li>
                        <li>
                          <Link href="/Dashboard">Dashboard</Link>
                        </li>
                        <li onClick={Logout}>
                          <span
                            style={{
                              color: "#000",
                              paddingTop: "10px",
                              display: "block",
                              cursor: "pointer",
                              // borderRadius: "7px",
                              // backgroundColor: "#f05915",
                              justifyContent: "center",
                            }}
                          >
                            Log out
                          </span>
                        </li>
                      </ul>
                    </li>
                  ) : (
                    <li>
                      <Link href="/Login">
                        <span
                          className="hover-lift"
                          style={{
                            color: "#fff",
                            paddingLeft: "20px",
                            paddingRight: "20px",
                            paddingTop: "10px",
                            paddingBottom: "10px",
                            display: "block",
                            cursor: "pointer",
                            borderRadius: "7px",
                            backgroundColor: "#f05915",
                            transition: "all 0.3s ease",
                          }}
                        >
                          Login
                        </span>
                      </Link>
                    </li>
                  )}

                  {/* <li><Link href="/coming-soon"> PROJECTS</Link></li> */}
                </div>
              </span>
            </div>

            <div className="col-xs-4 for-mobile-inline">
              {/* <Link href="/take-the-challenge" className='for-desktop'> <div className="new-challenge-btn"><span className=""> <span>Accept Challenge</span></span></div></Link> */}
              <div className="menu-btn-box for-mobile hover-lift" onClick={openMobileMenu}>
                    <span>MENU</span>

              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
