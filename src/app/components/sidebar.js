"use client";
import { React, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSessionStorage } from "@/app/utils/useSessionStorage";
import { useRouter } from "next/navigation";

export default function Sidebar() {
  const router = useRouter();
  const apiRoute = process.env.API_ROUTE2; // api base url
  const [gallery, setGallery] = useState([]); //storing intitiative response
  var userId = useSessionStorage()?.userId;
  // const userImg = useSessionStorage()?.userImage;
  const userName = useSessionStorage()?.name || "User";
  const [profileImage, setProfileImage] = useState("");
  //logout functionality
  const Logout = () => {
    localStorage.removeItem("webloginData");
    localStorage.removeItem("profileImage");
    setInterval(() => {
      router.push("/");
      window.location.reload();
    }, 1000);
  };
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedValue = window.localStorage.getItem("profileImage");
      setProfileImage(storedValue == "undefined" ? "" : storedValue); // Handle potential errors
    }
  }, [userId]);
  //open/close onclick submenu function
  const openSubmenu = (e) => {
    // console.log(e.target.nextSibling);
    if (e.target.nextSibling.style.display == "block") {
      e.target.nextSibling.style.display = "none";
    } else {
      e.target.nextSibling.style.display = "block";
    }
  };
  //fetching the inititative list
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
  }, [userId, apiRoute]);

  return (
    <>
      <div className="side-header">
        <div className="close-side-header">X</div>
        <div className="main-links-box">
          <ul>
            {userId ? (
              <li>
                <span>
                  <Image
                    src={profileImage}
                    alt="user"
                    width={40}
                    height={40}
                    style={{ borderRadius: "20px" }}
                  />{" "}
                  {userName} <i className="fa fa-angle-down"></i>
                </span>
                <ul>
                  <li>
                    <Link href="/Dashboard">Dashboard</Link>
                  </li>
                  <li onClick={Logout}>
                    <span
                      style={{
                        fontWeight: "400",
                        color: "#000",
                        display: "block",
                        marginTop: "5px",
                        cursor: "pointer",
                        fontSize: "17px",
                      }}
                    >
                      Log out
                    </span>
                  </li>
                </ul>
              </li>
            ) : (
              <li>
                <Link href="/Login"> Log in </Link>
              </li>
            )}
            <li>
              {" "}
              <Link href="/">Home</Link>{" "}
            </li>
            <li>
              <span>
                About Us <i className="fa fa-angle-down"></i>
              </span>
              <ul>
                <li>
                  <Link href="/Our-story">Our Story</Link>
                </li>
                <li style={{ marginTop: "17px" }}>
                  <div
                    onClick={(e) => openSubmenu(e)}
                    style={{ marginBottom: "10px" }}
                  >
                    Our Teams <i className="fa fa-angle-down"></i>
                  </div>
                  <ul style={{ display: "none" }}>
                    <li>
                      <Link href="/Patrons">Patrons</Link>
                    </li>
                    <li>
                      <Link href="/Governance">Governance</Link>
                    </li>
                  </ul>
                </li>

                <li>
                  <Link href="/Partners">Partners</Link>
                </li>

                <li style={{ marginTop: "17px" }}>
                  <div
                    onClick={(e) => openSubmenu(e)}
                    style={{ marginBottom: "10px" }}
                  >
                    Our Projects <i className="fa fa-angle-down"></i>
                  </div>
                  <ul style={{ display: "none" }}>
                    <li>
                      <Link href="/ISRProjects">ISR Projects</Link>
                    </li>
                    <li>
                      <Link href="/CSRProjects">CSR Projects</Link>
                    </li>
                  </ul>
                </li>
                <li>
                  <Link href="/Blogs">Blogs</Link>
                </li>
              </ul>
            </li>
            <li>
              {" "}
              <span>
                Initiatives <i className="fa fa-angle-down"></i>
              </span>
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
              </ul>
            </li>

            <li>
              {" "}
              <span>
                {" "}
                Gallery <i className="fa fa-angle-down"></i>
              </span>
              <ul>
                {gallery.map((item, i) => {
                  return (
                    <li key={item.initiativeId}>
                      <Link href={`/Gallery/${item.initiativeId}`}>
                        {item.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>

            {/* <li><Link href="/coming-soon"> Projects</Link></li> */}
            {/* <li><Link href="/take-the-challenge">Take the Challenge</Link></li> */}
            <li>
              <span>
                {" "}
                Contact <i className="fa fa-angle-down"></i>
              </span>
              <ul>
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
              </ul>
            </li>
          </ul>
        </div>

        <div className="" style={{ maxWidth: "100%" }}>
          <Link
            className=""
            href="https://apps.apple.com/in/app/ignitingminds/id6476493245"
            target="_blank"
            rel="noopener noreferrer"
            style={{ width: "48%", display: "inline-block" }}
          >
            <Image src="/images/apple-store.png" fill alt="menu icon" />
          </Link>
          <Link
            className=""
            href="https://play.google.com/store/apps/details?id=com.ignitingminds"
            target="_blank"
            rel="noopener noreferrer"
            style={{ width: "50%", marginLeft: "1%", display: "inline-block" }}
          >
            <Image src="/images/android-play.png" fill alt="menu icon" />
          </Link>
        </div>

        <div className="main-sublinks-box">
          <ul>
            <li>
              <Link href="/PrivacyPolicy">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/Terms-condition">Terms & Conditions</Link>
            </li>
            <li>
              <Link href="/Registration-policy">Registration Policy</Link>
            </li>
            <li>
              <Link href="/Refund-cancellation">
                Refund & Cancellation Policy
              </Link>
            </li>
          </ul>
        </div>

        <div className="main-social-links-box">
          <ul>
            <li>
              <Link href="https://www.instagram.com/ignitingmindsorg/">
                <i className="fa fa-instagram"></i>
              </Link>
            </li>
            <li>
              <Link href="https://m.facebook.com/IMOGIC6" target="_blank" rel="noopener noreferrer">
                <i className="fa fa-facebook-f"></i>
              </Link>
            </li>
            <li>
              <Link
                href="https://x.com/ignitingmindsin"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa fa-twitter"></i>
              </Link>
            </li>
            <li>
              <Link
                href="https://youtube.com/@IgnitingMindsIn?si=YzEoMSPDqNTU_OPa"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa fa-youtube-play"></i>
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="mobile-div">
        <div className="mobile-div-box">
          <Image src="/images/mobile-div.png" alt="mobile img" fill={true} />
        </div>
      </div>
    </>
  );
}
