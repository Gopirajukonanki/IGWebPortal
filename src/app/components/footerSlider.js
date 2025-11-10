"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import Link from "next/link";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";

const OwlCarousel = dynamic(() => import("react-owl-carousel"), {
  // Dynamically import owl-carousel component for client-side rendering
  ssr: false,
});

export default function FooterSlider() {
  const [leaderlist, setLeaderlist] = useState([]); // Celebrity list variable
  const [loading, setLoading] = useState(true);
  const apiRoute2 = process.env.NEXT_PUBLIC_API_ROUTE; // Base URL
  const userId = process.env.NEXT_PUBLIC_USER_ID; // User ID

  useEffect(() => {
    // Getting all celebrity list data
    const axios = require("axios");
    let data = JSON.stringify({ userId: userId });
    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: `${apiRoute2}/celebritylist`,
      headers: { "Content-Type": "application/json" },
      data: data,
    };

    axios
      .request(config)
      .then(function (response) {
        setLeaderlist(response?.data?.Data);
      })
      .then(() => setLoading(false))
      .catch((error) => {
        console.log(error);
      });
  }, [apiRoute2, userId]);

  const options = {
    loop: true,
    margin: 0,
    dots: false,
    autoplay: true, // Start autoplay by default
    autoplayTimeout: 5000,
    nav: false,
    responsive: {
      0: {
        items: 1,
        autoplay: true,
        margin: 0,
      },
      600: {
        items: 1,
        margin: 0,
      },
      1000: {
        items: 1,
        margin: 30,
      },
    },
  };

  // Pause and resume handlers
  const handleMouseEnter = (carousel) => {
    carousel.trigger("stop.owl.autoplay"); // Pause autoplay
  };

  const handleMouseLeave = (carousel) => {
    carousel.trigger("play.owl.autoplay"); // Resume autoplay
  };

  return (
    <>
      {leaderlist?.length > 0 ? (
        <div
          className="slider-container"
          onMouseEnter={(e) =>
            handleMouseEnter($(e.currentTarget).find(".owl-carousel"))
          }
          onMouseLeave={(e) =>
            handleMouseLeave($(e.currentTarget).find(".owl-carousel"))
          }
        >
          <OwlCarousel className="slider-items owl-carousel" {...options}>
            {leaderlist?.map((item, i) => {
              return (
                <li className="item" key={item.celebId}>
                  <div className="footer-slider-box">
                    <div className="footer-slider-img">
                      <Image src={item.image} fill={true} alt={item.name} />
                    </div>
                    <div className="footer-slider-txt">
                      <div className="footer-slider-txt-name">{item.name}</div>
                      <div className="footer-slider-txt-profile">
                        {item.designation}
                      </div>
                      <div className="footer-slider-txt-content">
                        {item.description}
                      </div>
                      <div className="footer-slider-txt-btn">
                        <Link
                          href={`/take-the-challenge/${item.celebId}`}
                          style={{ color: "#fff" }}
                        >
                          Accept Challenge
                        </Link>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </OwlCarousel>
        </div>
      ) : (
        ""
      )}
    </>
  );
}
