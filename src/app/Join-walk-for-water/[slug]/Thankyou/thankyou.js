"use client";
import { useState, useEffect } from "react";
import Footer from "@/app/components/footer"; //footer component
import Image from "next/image";
import Header_new from "@/app/components/header_new"; //header component
import {
  FacebookIcon,
  FacebookShareButton,
  TwitterShareButton,
  WhatsappIcon,
  WhatsappShareButton,
  XIcon,
  LinkedinShareButton,
  LinkedinIcon,
} from "react-share";
import DownloadIcon from "@mui/icons-material/Download";

export default function Thankyou({ params }) {
  const title =
    "I took a 'Walk for Water' pledge on Igniting Minds. Join me in conserving our future!";
  const [url, setUrl] = useState("");
  const [frame, setFrame] = useState("");
  const [image, setImage] = useState("");
  const apiRoute = process.env.API_ROUTE; //api base url
  useEffect(() => {
    setUrl(
      `${window.location.href}/thank`
    );
  }, [image]);

  const myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");

  const raw = JSON.stringify({
    formId: params.slug,
  });

  const requestOptions = {
    method: "POST",
    headers: myHeaders,
    body: raw,
    redirect: "follow",
  };
  //fetch water challenge image frame
  fetch(`${apiRoute}/waterChallengeFrame`, requestOptions)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      return response.json();
    })
    .then((result) => {
      setFrame(result.Data.frameImage);
      setImage(result.Data.image);
    })
    .catch((error) =>
      console.error("Error fetching water challenge frame:", error)
    );

  const DownloadImage = () => {
    const imageUrl = frame; // Replace with your image URL

    //function for making image downloadable
    const handleDownload = async (e) => {
      e.preventDefault();
      try {
        // Fetch the image
        const response = await fetch(imageUrl, {
          method: "GET",
          headers: {
            "Content-Type": "application/octet-stream",
          },
        });
        // Check if the fetch was successful
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        // Convert the response to a Blob
        const blob = await response.blob();
        // Create a temporary URL for the Blob
        const url = window.URL.createObjectURL(blob);
        // Create an <a> element for the download
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", "selfie.jpg"); // Default file name
        // Append the link to the document
        document.body.appendChild(link);
        // Programmatically click the link to trigger the download
        link.click();
        // Remove the link from the document
        document.body.removeChild(link);
        // Revoke the Blob URL
        window.URL.revokeObjectURL(url);
      } catch (error) {
        console.error("Error downloading the image:", error);
      }
    };

    return (
      <div>
        {/* <img id="imageToDownload" src={imageUrl} alt="Image" /> */}
        <p className="walknewtxt" style={{ textAlign: "center" }}>
          <a
            onClick={handleDownload}
            class="btn-circle"
            style={{ cursor: "pointer", marginLeft: "0" }}
          >
            <DownloadIcon
              style={{ fontSize: "20px", verticalAlign: "bottom" }}
            />{" "}
            Download Selfie
          </a>
        </p>
      </div>
    );
  };

  return (
    <>
      <div id="handler-first"></div>

      <div className="header-wrap">
        {/* header */}
        <Header_new />
      </div>

      <div className="desktop-div">
        <div className="container">
          <div className="row" style={{ paddingTop: "12%" }}>
            <div className="col-md-3"></div>
            <div className="col-md-6">
              <div className="water-thank1">
                <div className="water-thank1-img">
                  <Image src={frame} fill alt="walk for water" />
                  <DownloadImage />
                </div>

                <div className="water-thank1-head" >
                <p style={{textAlign:"center"}}>Join the Blue Revolution!</p>
                  <p style={{textAlign:"center"}}>
                    {" "}
                    Share your {"Walk for Water"} pledge and inspire others to
                    take action today!{" "}
                  </p>
                </div>
                <div className="water-thank1-sharebox">
                  <div className="water-thank1-share">
                    <FacebookShareButton
                      url={url}
                      quote={title}
                      title={title}
                      className="Demo__some-network__share-button"
                      style={{
                        border: "1px solid #000",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: "10px",
                        width: "100%",
                        padding: "9px 23px",
                      }}
                    >
                      <FacebookIcon size={20} round bgStyle={{}} />{" "}
                      <span> Facebook</span>
                    </FacebookShareButton>
                  </div>

                  <div className="water-thank1-share">
                    <WhatsappShareButton
                      url={url}
                      // quote={title}
                      // title={title}
                      className="Demo__some-network__share-button"
                      style={{
                        border: "1px solid #000",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: "10px",
                        width: "100%",
                        padding: "9px 23px",
                      }}
                    >
                      <WhatsappIcon size={20} round bgStyle={{}} />{" "}
                      <span> WhatsApp</span>
                    </WhatsappShareButton>
                  </div>

                  <div className="water-thank1-share">
                    <TwitterShareButton
                      url={url}
                      title={title}
                      quote={title}
                      className="Demo__some-network__share-button"
                      style={{
                        border: "1px solid #000",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: "10px",
                        width: "100%",
                        padding: "9px 23px",
                      }}
                    >
                      <XIcon size={20} round bgStyle={{}} />{" "}
                      <span> Twitter</span>
                    </TwitterShareButton>
                  </div>

                  <div className="water-thank1-share">
                    <LinkedinShareButton
                      url={url}
                      title={title}
                      quote={title}
                      className="Demo__some-network__share-button"
                      style={{
                        border: "1px solid #000",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: "10px",
                        width: "100%",
                        padding: "9px 23px",
                      }}
                    >
                      <LinkedinIcon size={20} round bgStyle={{}} />{" "}
                      <span> Linkedin</span>
                    </LinkedinShareButton>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* footer */}

        <Footer isVisible="false" />
      </div>
    </>
  );
}
