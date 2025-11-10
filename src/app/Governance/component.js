"use client";
import { useState, useEffect } from "react";
import Footer from "@/app/components/footer"; //footer component
import Image from "next/image";
import Link from "next/link";
import Header_new from "@/app/components/header_new"; //header component
import EcoWarrior from "@/app/components/slider-eco-warriors"; //eco-chamoion slider component
import axios from "axios";

export default function Governance() {
  const [governance, setGovernance] = useState(); //variable governance data
  const [volunteer, setVolunteer] = useState(); //variable volunterr data
  const [loading, setLoading] = useState(true);
  const apiRoute = process.env.API_ROUTE; //api base url
  const userId = process.env.BROWSER_ID; //user id
  const [bannerImages, setBannerImages] = useState({
    desktop: "",
    mobile: "",
  });
  useEffect(() => {
    const fetchMeta = () => {
      let data = JSON.stringify({ type: "governance" });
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
        .catch((error) => { });
    };

    fetchMeta();
  }, [apiRoute]);
  useEffect(() => {
    //  fetching founder list
    axios
      .post(
        `${apiRoute}/founderlist`,
        { userId: userId },
        { headers: { "Content-Type": "application/json" } }
      )
      .then(function (response) {
        setGovernance(response.data.Data.Founder);
        setVolunteer(response.data.Data.Volunteer);
        // console.log(patrons)
      })
      .then(setLoading(false));
  }, [apiRoute, userId]);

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

      <section className="other-page-cover">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              {/*--------------Governance----------------------------*/}
              {governance ? (
                <>
                  <div className="other-page-head">
                    <h1 className="sec-head">Governance</h1>
                  </div>
                  {governance.map((item, i) => {
                    return (
                      <>
                        {i % 2 === 0 ? (
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              marginBottom: "40px",
                            }}
                            key={i}
                            data={i}
                            className="odd-patrons-block"
                          >
                            <div
                              style={{
                                width: "22%", // Fixed width for consistency
                                height: "auto", // Allow height to scale based on the content's height
                                overflow: "hidden",
                                borderRadius: "20px", // Border radius for rounded corners
                                // marginRight: "20px", // Adds space between image and text
                                display: "flex",
                              }}
                              className="patrons-image-odd"
                            >
                              {" "}
                              <Image
                                src={item.image}
                                alt={item.name}
                                style={{
                                  borderRadius: "20px",
                                  width: "100%", // Ensures image takes up the full width of the container
                                  height: "100%", // Ensures image takes up the full height of the container
                                }}
                                layout="intrinsic" // Ensures the image keeps its aspect ratio
                                width={500} // Control width
                                height={500}
                              />
                            </div>
                            <div className="col-md-9 patrons-description">
                              <div className="home-sec2-txt patron-edit text-align-left">
                                <h2>{item.name}</h2>
                                <h5>{item.designation}</h5>
                                <p>{item.introduction}</p>
                                <div className="governance-social-media">
                                  <ul>
                                    {item.twitter == "undefined" ? (
                                      ""
                                    ) : (
                                      <li>
                                        <Link
                                          href={item.twitter}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                        >
                                          <Image
                                            src="/images/twitter.png"
                                            fill
                                            alt="twiiter"
                                          ></Image>
                                        </Link>
                                      </li>
                                    )}

                                    {item.facebook == "undefined" ? (
                                      ""
                                    ) : (
                                      <li>
                                        <Link
                                          href={item.facebook}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                        >
                                          <Image
                                            src="/images/facebook.png"
                                            fill
                                            alt="twiiter"
                                          ></Image>
                                        </Link>
                                      </li>
                                    )}

                                    {item.linkedin == "undefined" ? (
                                      ""
                                    ) : (
                                      <li>
                                        <Link
                                          href={item.linkedin}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                        >
                                          <Image
                                            src="/images/linkedin.png"
                                            fill
                                            alt="twiiter"
                                          ></Image>
                                        </Link>
                                      </li>
                                    )}
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              marginBottom: "40px",
                            }}
                            key={i + 1}
                            data={i + 1}
                            className="odd-patrons-block"
                          >
                            <div
                              style={{
                                width: "22%", // Fixed width for consistency
                                height: "auto", // Allow height to scale based on the content's height
                                overflow: "hidden",
                                borderRadius: "20px", // Border radius for rounded corners
                                // marginRight: "20px", // Adds space between image and text
                                display: "flex",
                              }}
                              className="patrons-image-mobile"
                            >
                              {" "}
                              <Image
                                src={item.image}
                                alt={item.name}
                                style={{
                                  borderRadius: "20px",
                                  width: "100%", // Ensures image takes up the full width of the container
                                  height: "100%", // Ensures image takes up the full height of the container
                                }}
                                layout="intrinsic" // Ensures the image keeps its aspect ratio
                                width={500} // Control width
                                height={500}
                              />
                            </div>
                            <div className="col-md-9 patrons-description">
                              <div className="home-sec2-txt patron-edit text-align-left">
                                <h2>{item.name}</h2>
                                <h5>{item.designation}</h5>
                                <p>{item.introduction}</p>
                                <div className="governance-social-media">
                                  <ul>
                                    {item.twitter == "undefined" ? (
                                      ""
                                    ) : (
                                      <li>
                                        <Link
                                          href={item.twitter}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                        >
                                          <Image
                                            src="/images/twitter.png"
                                            fill
                                            alt="twiiter"
                                          ></Image>
                                        </Link>
                                      </li>
                                    )}

                                    {item.facebook == "undefined" ? (
                                      ""
                                    ) : (
                                      <li>
                                        <Link
                                          href={item.facebook}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                        >
                                          <Image
                                            src="/images/facebook.png"
                                            fill
                                            alt="twiiter"
                                          ></Image>
                                        </Link>
                                      </li>
                                    )}

                                    {item.linkedin == "undefined" ? (
                                      ""
                                    ) : (
                                      <li>
                                        <Link
                                          href={item.linkedin}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                        >
                                          <Image
                                            src="/images/linkedin.png"
                                            fill
                                            alt="twiiter"
                                          ></Image>
                                        </Link>
                                      </li>
                                    )}
                                  </ul>
                                </div>
                              </div>
                            </div>
                            <div
                              style={{
                                width: "22%", // Fixed width for consistency
                                height: "auto", // Allow height to scale based on the content's height
                                overflow: "hidden",
                                borderRadius: "20px", // Border radius for rounded corners
                                // marginRight: "20px", // Adds space between image and text
                                display: "flex",
                              }}
                              className="patrons-image"
                            >
                              {" "}
                              <Image
                                src={item.image}
                                alt={item.name}
                                style={{
                                  borderRadius: "20px",
                                  width: "100%", // Ensures image takes up the full width of the container
                                  height: "100%", // Ensures image takes up the full height of the container
                                }}
                                layout="intrinsic" // Ensures the image keeps its aspect ratio
                                width={500} // Control width
                                height={500}
                              />
                            </div>
                            {/* <div
                              style={{
                                width: "22%", // Fixed width for consistency
                                height: "auto", // Allow height to scale based on the content's height
                                overflow: "hidden",
                                borderRadius: "20px", // Border radius for rounded corners
                                // marginRight: "20px", // Adds space between image and text
                                display: "flex",
                              }}
                              className="patrons-image-odd"
                            >
                              {" "}
                              <Image
                                src={item.image}
                                alt={item.name}
                                style={{
                                  borderRadius: "20px",
                                  width: "100%", // Ensures image takes up the full width of the container
                                  height: "100%", // Ensures image takes up the full height of the container
                                }}
                                layout="intrinsic" // Ensures the image keeps its aspect ratio
                                width={500} // Control width
                                height={500}
                              />
                            </div> */}
                          </div>
                        )}{" "}
                      </>
                    );
                  })}
                </>
              ) : (
                ""
              )}
              {/*--------------Governance----------------------------*/}

              {/*--------------volunteer----------------------------*/}
              {volunteer ? (
                <>
                  <div className="other-page-head">
                    <h1 className="sec-head">Volunteers</h1>
                  </div>
                  {volunteer.map((item, i) => {
                    return (
                      <>
                        {i % 2 === 0 ? (
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              marginBottom: "40px",
                            }}
                            key={i}
                            data={i}
                            className="odd-patrons-block"
                          >
                            <div
                              style={{
                                width: "22%", // Fixed width for consistency
                                height: "auto", // Allow height to scale based on the content's height
                                overflow: "hidden",
                                borderRadius: "20px", // Border radius for rounded corners
                                //  marginRight: "20px", // Adds space between image and text
                                display: "flex",
                              }}
                              className="patrons-image-odd"
                            >
                              {" "}
                              <Image
                                src={item.image}
                                alt={item.name}
                                style={{
                                  borderRadius: "20px",
                                  width: "100%", // Ensures image takes up the full width of the container
                                  height: "100%", // Ensures image takes up the full height of the container
                                }}
                                layout="intrinsic" // Ensures the image keeps its aspect ratio
                                width={500} // Control width
                                height={500}
                              />
                            </div>
                            <div className="col-md-9 patrons-description">
                              <div className="home-sec2-txt patron-edit text-align-left">
                                <h2>{item.name}</h2>
                                <h5>{item.designation}</h5>
                                <p>{item.introduction}</p>
                                <div className="governance-social-media">
                                  <ul>
                                    {item.twitter == "undefined" ? (
                                      ""
                                    ) : (
                                      <li>
                                        <Link
                                          href={item.twitter}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                        >
                                          <Image
                                            src="/images/twitter.png"
                                            fill
                                            alt="twiiter"
                                          ></Image>
                                        </Link>
                                      </li>
                                    )}

                                    {item.facebook == "undefined" ? (
                                      ""
                                    ) : (
                                      <li>
                                        <Link
                                          href={item.facebook}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                        >
                                          <Image
                                            src="/images/facebook.png"
                                            fill
                                            alt="twiiter"
                                          ></Image>
                                        </Link>
                                      </li>
                                    )}

                                    {item.linkedin == "undefined" ? (
                                      ""
                                    ) : (
                                      <li>
                                        <Link
                                          href={item.linkedin}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                        >
                                          <Image
                                            src="/images/linkedin.png"
                                            fill
                                            alt="twiiter"
                                          ></Image>
                                        </Link>
                                      </li>
                                    )}
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              marginBottom: "40px",
                            }}
                            key={i + 1}
                            data={i + 1}
                            className="odd-patrons-block"
                          >
                            <div
                              style={{
                                width: "22%", // Fixed width for consistency
                                height: "auto", // Allow height to scale based on the content's height
                                overflow: "hidden",
                                borderRadius: "20px", // Border radius for rounded corners
                                // marginRight: "20px", // Adds space between image and text
                                display: "flex",
                              }}
                              className="patrons-image-mobile"
                            >
                              {" "}
                              <Image
                                src={item.image}
                                alt={item.name}
                                style={{
                                  borderRadius: "20px",
                                  width: "100%", // Ensures image takes up the full width of the container
                                  height: "100%", // Ensures image takes up the full height of the container
                                }}
                                layout="intrinsic" // Ensures the image keeps its aspect ratio
                                width={500} // Control width
                                height={500}
                              />
                            </div>
                            <div className="col-md-9 patrons-description">
                              <div className="home-sec2-txt patron-edit text-align-left">
                                <h2>{item.name}</h2>
                                <h5>{item.designation}</h5>
                                <p>{item.introduction}</p>
                                <div className="governance-social-media">
                                  <ul>
                                    {item.twitter == "undefined" ? (
                                      ""
                                    ) : (
                                      <li>
                                        <Link
                                          href={item.twitter}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                        >
                                          <Image
                                            src="/images/twitter.png"
                                            fill
                                            alt="twiiter"
                                          ></Image>
                                        </Link>
                                      </li>
                                    )}

                                    {item.facebook == "undefined" ? (
                                      ""
                                    ) : (
                                      <li>
                                        <Link
                                          href={item.facebook}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                        >
                                          <Image
                                            src="/images/facebook.png"
                                            fill
                                            alt="twiiter"
                                          ></Image>
                                        </Link>
                                      </li>
                                    )}

                                    {item.linkedin == "undefined" ? (
                                      ""
                                    ) : (
                                      <li>
                                        <Link
                                          href={item.linkedin}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                        >
                                          <Image
                                            src="/images/linkedin.png"
                                            fill
                                            alt="twiiter"
                                          ></Image>
                                        </Link>
                                      </li>
                                    )}
                                  </ul>
                                </div>
                              </div>
                            </div>
                            <div
                              style={{
                                width: "22%", // Fixed width for consistency
                                height: "auto", // Allow height to scale based on the content's height
                                overflow: "hidden",
                                borderRadius: "20px", // Border radius for rounded corners
                                // marginRight: "20px", // Adds space between image and text
                                display: "flex",
                              }}
                              className="patrons-image"
                            >
                              {" "}
                              <Image
                                src={item.image}
                                alt={item.name}
                                style={{
                                  borderRadius: "20px",
                                  width: "100%", // Ensures image takes up the full width of the container
                                  height: "100%", // Ensures image takes up the full height of the container
                                }}
                                layout="intrinsic" // Ensures the image keeps its aspect ratio
                                width={500} // Control width
                                height={500}
                              />
                            </div>
                          </div>
                        )}{" "}
                      </>
                    );
                  })}
                </>
              ) : (
                ""
              )}
              {/*--------------Volunteer----------------------------*/}
            </div>
          </div>
        </div>
      </section>

      <section className="home-sec8">
        <div className="container">
          <div className="home-sec8-box">
            <div className="row">
              <div className="col-md-12">
                <div className="">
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

      {/* footer */}
      <Footer />
    </>
  );
}
